import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import express from 'express';
import serverless from 'serverless-http';
import {
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const s3 = new S3Client({ region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-east-1' });
const bucket = process.env.BLOG_S3_BUCKET || '';
const configuredPrefix = (process.env.BLOG_S3_PREFIX || '').replace(/^\/+|\/+$/g, '');
const keyPrefix = configuredPrefix ? `${configuredPrefix}/` : '';
const articlePrefix = `${keyPrefix}articles/`;
const imagePrefix = `${keyPrefix}images/`;
const allowedImageTypes = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
]);
const defaultAdmins = ['gladston.360443@gmail.com', 'elshaddai.cloudstack@gmail.com', 'elshaddai.cloud@hotmail.com'];
const adminEmails = new Set((process.env.BLOG_ADMIN_EMAILS || defaultAdmins.join(','))
  .split(',').map(email => email.trim().toLowerCase()).filter(Boolean));
const scrypt = promisify(crypto.scrypt);
const loginAttempts = new Map();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

app.disable('x-powered-by');
app.use(express.json({ limit: '150kb' }));

const allowedOrigins = new Set((process.env.BLOG_ALLOWED_ORIGINS || '')
  .split(',').map(origin => origin.trim()).filter(Boolean));

app.use((req, res, next) => {
  const origin = req.get('origin');
  const host = req.get('host');
  const sameHost = origin && host && new URL(origin).host === host;
  const isAllowed = !origin || sameHost || allowedOrigins.has(origin);
  if (!isAllowed) return res.status(403).json({ error: 'This origin is not allowed.' });
  if (origin) {
    res.set('Access-Control-Allow-Origin', origin);
    res.set('Vary', 'Origin');
    res.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.set('Access-Control-Max-Age', '600');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const apiError = (status, message) => Object.assign(new Error(message), { status });
const requireS3 = (req, res, next) => {
  if (!bucket) return res.status(503).json({ error: 'Blog storage is not configured.' });
  next();
};

function safeSlug(value) {
  return String(value || '').toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
}

function readTime(content) {
  return `${Math.max(1, Math.ceil(String(content).trim().split(/\s+/).filter(Boolean).length / 220))} min read`;
}

function getPasswordHash() {
  const [algorithm, salt, hash, extra] = String(process.env.BLOG_ADMIN_PASSWORD_HASH || '').split('$');
  if (algorithm !== 'scrypt' || !salt || !hash || extra || !/^[a-f0-9]+$/i.test(salt) || !/^[a-f0-9]+$/i.test(hash)) return null;
  return { salt: Buffer.from(salt, 'hex'), hash: Buffer.from(hash, 'hex') };
}

async function verifyPassword(password) {
  const stored = getPasswordHash();
  if (!stored || stored.hash.length < 32) return false;
  const candidate = await scrypt(password, stored.salt, stored.hash.length);
  return crypto.timingSafeEqual(Buffer.from(candidate), stored.hash);
}

function issueToken(email) {
  const secret = process.env.BLOG_ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw apiError(503, 'Admin sessions are not configured.');
  const payload = Buffer.from(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS })).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function verifyToken(token) {
  const secret = process.env.BLOG_ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32 || typeof token !== 'string') return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest();
  let actual;
  try { actual = Buffer.from(signature, 'base64url'); } catch { return null; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!adminEmails.has(String(claims.email || '').toLowerCase()) || claims.exp <= Date.now() / 1000) return null;
    return String(claims.email).toLowerCase();
  } catch { return null; }
}

function requireAdmin(req, res, next) {
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  const email = verifyToken(token);
  if (!email) return res.status(401).json({ error: 'Sign in with an administrator account to continue.' });
  req.adminEmail = email;
  next();
}

function loginRateAllowed(ip) {
  const now = Date.now();
  const current = loginAttempts.get(ip);
  if (!current || now - current.start > LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { start: now, count: 1 });
    return true;
  }
  if (current.count >= MAX_LOGIN_ATTEMPTS) return false;
  current.count += 1;
  return true;
}

async function readObject(key) {
  const result = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  const text = await result.Body?.transformToString('utf-8');
  if (!text) throw apiError(404, 'Article not found.');
  return JSON.parse(text);
}

async function listArticles() {
  const keys = [];
  let continuationToken;
  do {
    const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: articlePrefix, ContinuationToken: continuationToken }));
    for (const item of page.Contents || []) if (item.Key?.endsWith('.json')) keys.push(item.Key);
    continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (continuationToken);

  const articles = await Promise.all(keys.map(async key => {
    try { return await readObject(key); }
    catch (error) { console.error('Could not read blog article object', { key, message: error.message }); return null; }
  }));
  return articles.filter(Boolean).sort((a, b) => String(b.publishedAt || b.updatedAt).localeCompare(String(a.publishedAt || a.updatedAt)));
}

async function withCoverUrl(article) {
  const { authorEmail, ...publicFields } = article;
  if (!article.coverImageKey) return { ...publicFields, coverImageUrl: '' };
  const url = await getSignedUrl(s3, new GetObjectCommand({ Bucket: bucket, Key: article.coverImageKey }), { expiresIn: 60 * 60 });
  return { ...publicFields, coverImageUrl: url };
}

function articleObjectKey(article) {
  return `${articlePrefix}${safeSlug(article.category)}/${safeSlug(article.slug)}.json`;
}

app.get('/api/blog/articles', requireS3, async (req, res, next) => {
  try {
    const articles = (await listArticles()).filter(article => article.published === true);
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(await Promise.all(articles.map(withCoverUrl)));
  } catch (error) { next(error); }
});

app.get('/api/blog/articles/:slug', requireS3, async (req, res, next) => {
  try {
    const slug = safeSlug(req.params.slug);
    const article = (await listArticles()).find(item => item.slug === slug && item.published === true);
    if (!article) return res.status(404).json({ error: 'Article not found.' });
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(await withCoverUrl(article));
  } catch (error) { next(error); }
});

app.post('/api/blog/admin/login', async (req, res, next) => {
  try {
    if (!loginRateAllowed(req.ip || 'unknown')) return res.status(429).json({ error: 'Too many sign-in attempts. Try again in 15 minutes.' });
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!getPasswordHash() || !process.env.BLOG_ADMIN_SESSION_SECRET || process.env.BLOG_ADMIN_SESSION_SECRET.length < 32) {
      return res.status(503).json({ error: 'Blog admin sign-in is not configured.' });
    }
    if (!email || !adminEmails.has(email) || !password || !(await verifyPassword(password))) {
      return res.status(401).json({ error: 'The email or password is incorrect.' });
    }
    res.set('Cache-Control', 'no-store');
    res.json({ token: issueToken(email), email, expiresIn: SESSION_TTL_SECONDS });
  } catch (error) { next(error); }
});

app.get('/api/blog/admin/articles', requireAdmin, requireS3, async (req, res, next) => {
  try {
    res.set('Cache-Control', 'no-store');
    res.json(await Promise.all((await listArticles()).map(withCoverUrl)));
  } catch (error) { next(error); }
});

app.post('/api/blog/admin/uploads/presign', requireAdmin, requireS3, async (req, res, next) => {
  try {
    const contentType = String(req.body?.contentType || '').toLowerCase();
    const size = Number(req.body?.size);
    const extension = allowedImageTypes.get(contentType);
    if (!extension || !Number.isSafeInteger(size) || size <= 0 || size > MAX_IMAGE_BYTES) {
      return res.status(400).json({ error: 'Upload a JPG, PNG, WebP, or GIF image no larger than 10 MB.' });
    }
    const category = safeSlug(req.body?.category) || 'general';
    const key = `${imagePrefix}${category}/${crypto.randomUUID()}.${extension}`;
    const uploadUrl = await getSignedUrl(s3, new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType, ContentLength: size }), { expiresIn: 5 * 60 });
    res.set('Cache-Control', 'no-store');
    res.json({ key, uploadUrl, expiresIn: 300 });
  } catch (error) { next(error); }
});

app.post('/api/blog/admin/articles', requireAdmin, requireS3, async (req, res, next) => {
  try {
    const { title, category, excerpt, content, coverImageKey, published } = req.body || {};
    const cleanTitle = String(title || '').trim();
    const cleanCategory = String(category || '').trim();
    const cleanExcerpt = String(excerpt || '').trim();
    const cleanContent = String(content || '').trim();
    if (!cleanTitle || cleanTitle.length > 120 || !cleanCategory || cleanCategory.length > 40 || !cleanExcerpt || cleanExcerpt.length > 220 || !cleanContent || cleanContent.length > 100000) {
      return res.status(400).json({ error: 'Complete the title, topic, short summary, and article body within the stated limits.' });
    }
    if (typeof coverImageKey !== 'string' || !coverImageKey.startsWith(imagePrefix) || coverImageKey.includes('..')) {
      return res.status(400).json({ error: 'Upload a cover photo before saving this article.' });
    }
    const imageInfo = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: coverImageKey }));
    if (imageInfo.ContentLength > MAX_IMAGE_BYTES || !allowedImageTypes.has(String(imageInfo.ContentType || '').toLowerCase())) {
      return res.status(400).json({ error: 'The uploaded cover photo must be a supported image smaller than 10 MB.' });
    }
    const now = new Date().toISOString();
    const slug = `${safeSlug(cleanTitle).slice(0, 54) || 'article'}-${crypto.randomBytes(3).toString('hex')}`;
    const article = {
      slug, title: cleanTitle, category: cleanCategory, excerpt: cleanExcerpt, content: cleanContent,
      author: req.adminEmail.split('@')[0], authorEmail: req.adminEmail,
      readTime: readTime(cleanContent), coverImageKey, published: published === true,
      createdAt: now, updatedAt: now, publishedAt: published === true ? now : null,
    };
    await s3.send(new PutObjectCommand({
      Bucket: bucket,
      Key: articleObjectKey(article),
      Body: JSON.stringify(article),
      ContentType: 'application/json; charset=utf-8',
      CacheControl: 'private, no-store',
      IfNoneMatch: '*',
    }));
    res.status(201).json(await withCoverUrl(article));
  } catch (error) { next(error); }
});

app.patch('/api/blog/admin/articles/:slug', requireAdmin, requireS3, async (req, res, next) => {
  try {
    if (typeof req.body?.published !== 'boolean') return res.status(400).json({ error: 'Choose whether the article is published.' });
    const slug = safeSlug(req.params.slug);
    const article = (await listArticles()).find(item => item.slug === slug);
    if (!article) return res.status(404).json({ error: 'Article not found.' });
    const key = articleObjectKey(article);
    const updated = {
      ...article,
      published: req.body.published,
      publishedAt: req.body.published ? (article.publishedAt || new Date().toISOString()) : null,
      updatedAt: new Date().toISOString(),
    };
    await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: JSON.stringify(updated), ContentType: 'application/json; charset=utf-8', CacheControl: 'private, no-store' }));
    res.json(await withCoverUrl(updated));
  } catch (error) { next(error); }
});

app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use(express.static(path.join(__dirname, 'build'), { maxAge: '1h', index: false }));
app.use((req, res) => res.sendFile(path.join(__dirname, 'build', 'index.html')));

app.use((error, req, res, next) => {
  const status = Number(error.status) || Number(error.$metadata?.httpStatusCode) || (error.name === 'NoSuchKey' ? 404 : 500);
  if (status >= 500) console.error('Blog API error', { path: req.path, name: error.name, message: error.message });
  if (status === 412) return res.status(409).json({ error: 'An article with this slug already exists. Try saving again.' });
  if (status === 404) return res.status(404).json({ error: error.message || 'Not found.' });
  res.status(status).json({ error: status >= 500 ? 'The blog service is temporarily unavailable.' : error.message });
});

export const handler = serverless(app);

if (process.env.NODE_ENV !== 'production' && process.env.AWS_LAMBDA_FUNCTION_NAME === undefined) {
  const port = Number(process.env.BLOG_API_PORT || process.env.PORT || 3000);
  app.listen(port, () => console.log(`Blog API listening on port ${port}`));
}
