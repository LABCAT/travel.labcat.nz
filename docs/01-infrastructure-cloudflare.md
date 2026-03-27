# 🛰️ ARGO | Infrastructure Setup (Cloudflare)

Argo leverages the entire Cloudflare ecosystem (Workers, Pages, R2) for global scalability. Follow these steps to get your keys:

## 1. Cloudflare Account ID
1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Look at the right sidebar in your browser: Your **Account ID** is listed there.
3. Save this to `CLOUDFLARE_ACCOUNT_ID`.

## 2. Generate API Token
1. Go to **My Profile** > **API Tokens**.
2. Click **Create Token**.
3. Use the **Edit Cloudflare Workers** template.
4. Ensure the token has access to:
   - Account: Cloudflare Workers (Edit)
   - Account: Cloudflare Pages (Edit)
   - Account: Cloudflare R2 (Edit)
5. Save the generated token to `CLOUDFLARE_API_TOKEN`.

## 3. Create R2 Bucket
1. Navigate to **R2** in the sidebar.
2. Click **Create bucket**.
3. Name it `argo-assets`.
4. Save the name to `R2_BUCKET_NAME`.
5. Go back to the **R2** main page (Overview).
6. On the right-hand sidebar, find **Account Details** and click **Manage R2 API Tokens**.
7. Click **Create API Token**.
    - Permissions: **Admin Read & Write**.
    - TTL: Forever (or your preference).
8. Save the **Access Key ID** and **Secret Access Key** for later.
