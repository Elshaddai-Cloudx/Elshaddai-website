# S3 blog publishing setup

The public journal is `/blogs`; administrators use `/admin/blogs`. The current AWS deployment already runs this React app through Lambda, so the Lambda Express service also provides the blog API. Article content and metadata are JSON objects in S3; images are separate S3 objects. No AWS credentials are sent to the browser.

## 1. Create the private bucket

Create `elshaddai-blog-content` in the same AWS Region as the Lambda function. Keep **Block all public access** enabled and enable bucket versioning. The API uses these object prefixes:

```text
articles/<category>/<slug>.json
images/<category>/<unique-file-name>
```

Set a bucket CORS rule for the site origin and local development origin. The browser uploads image bytes directly to a short-lived presigned S3 URL:

```json
[
  {
    "AllowedOrigins": ["https://YOUR-SITE-DOMAIN", "http://localhost:3000"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["Content-Type"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 1800
  }
]
```

## 2. Configure the Lambda execution role

The deployment script attaches an inline policy limited to `articles/` and `images/` in `BLOG_S3_BUCKET` (default `elshaddai-blog-content`). To use a different bucket or object prefix, set `BLOG_S3_BUCKET` and `BLOG_S3_PREFIX` before running `deployment-scripts/create-lambda.sh`. The Lambda role uses its normal AWS credentials provider; do not create frontend access keys.

The API needs these Lambda environment variables:

```text
BLOG_S3_BUCKET=elshaddai-blog-content
BLOG_S3_PREFIX=
BLOG_ADMIN_EMAILS=gladston.360443@gmail.com,elshaddai.cloudstack@gmail.com,elshaddai.cloud@hotmail.com
BLOG_ADMIN_PASSWORD_HASH=<output from the password hash script>
BLOG_ADMIN_SESSION_SECRET=<random secret with at least 32 characters>
BLOG_ALLOWED_ORIGINS=https://YOUR-SITE-DOMAIN
AWS_REGION=us-east-1
```

Set them in Lambda configuration or your deployment secret store. Use a fresh admin password rather than reusing the one shared in chat. Generate its hash in a terminal; the script hides typed input and prints only the salted scrypt hash:

```bash
node scripts/create-blog-password-hash.mjs
```

Generate the session signing secret separately, for example with `openssl rand -hex 32`. Keep both values out of the repository and frontend build variables. The API accepts the three administrator emails above; the hash is checked server-side, and signed sessions expire after eight hours.

## 3. Local development

Run the API and Vite frontend in separate terminals:

```bash
BLOG_API_PORT=3001 BLOG_S3_BUCKET=elshaddai-blog-content BLOG_ADMIN_PASSWORD_HASH='scrypt$...' BLOG_ADMIN_SESSION_SECRET='at-least-32-random-characters-here' BLOG_ALLOWED_ORIGINS='http://localhost:3000' npm run blog:api
npm run dev
```

Vite proxies `/api/blog` to the local API. Your local shell must have AWS credentials with the same limited S3 permissions; the app itself never reads or embeds access keys.

## 4. Publishing flow

1. An administrator signs in at `/admin/blogs` using an allowlisted email and the configured password.
2. The API issues an eight-hour signed session token.
3. The admin page requests a five-minute presigned `PUT` URL for the cover image and uploads it directly to S3.
4. The API validates the uploaded image, then stores article content and metadata as JSON in S3.
5. `/api/blog/articles` and `/api/blog/articles/:slug` return published posts. Cover images are served through one-hour presigned `GET` URLs; the bucket remains private.

The Lambda API includes a small in-memory login throttle. For deployments exposed to the public internet, add AWS WAF or API Gateway throttling for durable rate limits. CloudFront with Origin Access Control can be added later for higher-volume image delivery; the current API does not require a public S3 bucket or CloudFront distribution.
