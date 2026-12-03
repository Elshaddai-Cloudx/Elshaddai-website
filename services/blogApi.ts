const API_BASE = String(import.meta.env.VITE_BLOG_API_BASE_URL || '').replace(/\/$/, '');

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  authorEmail?: string;
  readTime: string;
  coverImageUrl: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...init.headers },
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status}).`);
  return result as T;
}

export const getPublishedArticles = () => request<BlogArticle[]>('/api/blog/articles');
export const getPublishedArticle = (slug: string) => request<BlogArticle>(`/api/blog/articles/${encodeURIComponent(slug)}`);

export async function adminLogin(email: string, password: string) {
  return request<{ token: string; email: string; expiresIn: number }>('/api/blog/admin/login', {
    method: 'POST', body: JSON.stringify({ email, password }),
  });
}

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });

export const getAdminArticles = (token: string) => request<BlogArticle[]>('/api/blog/admin/articles', { headers: authHeaders(token) });

export async function saveArticle(token: string, article: {
  title: string; category: string; excerpt: string; content: string; published: boolean; photo: File;
}) {
  const upload = await request<{ key: string; uploadUrl: string }>('/api/blog/admin/uploads/presign', {
    method: 'POST', headers: authHeaders(token),
    body: JSON.stringify({ category: article.category, contentType: article.photo.type, size: article.photo.size }),
  });
  const uploadResult = await fetch(upload.uploadUrl, {
    method: 'PUT', headers: { 'Content-Type': article.photo.type }, body: article.photo,
  });
  if (!uploadResult.ok) throw new Error('The cover photo could not be uploaded. Check the S3 bucket CORS settings.');
  return request<BlogArticle>('/api/blog/admin/articles', {
    method: 'POST', headers: authHeaders(token),
    body: JSON.stringify({ title: article.title, category: article.category, excerpt: article.excerpt, content: article.content, published: article.published, coverImageKey: upload.key }),
  });
}

export const updateArticlePublished = (token: string, slug: string, published: boolean) => request<BlogArticle>(
  `/api/blog/admin/articles/${encodeURIComponent(slug)}`,
  { method: 'PATCH', headers: authHeaders(token), body: JSON.stringify({ published }) },
);
