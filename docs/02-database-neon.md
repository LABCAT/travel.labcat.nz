# 🛰️ ARGO | Infrastructure Setup (Neon Database)

Argo uses **Neon** for serverless Postgres. Its native HTTP driver and branching features make it the perfect companion for Cloudflare Workers.

## 1. Create a Neon Account
1. Go to [Neon.tech](https://neon.tech) and sign up.
2. Create a new project named `argo`.
3. Choose the region closest to your target audience (e.g., US East, Frankfurt, etc.).

## 2. Get your Connection String
1. In the Neon Console, look for the **Connection Details** widget on the Dashboard.
2. Select **Drizzle** from the framework dropdown.
3. Toggle "Pooled connection" to **OFF** (Argo uses the HTTP driver which doesn't need pooling).
4. Copy the connection string. It should look like:
   `postgres://user:password@subdomain.region.aws.neon.tech/argo?sslmode=require`

## 3. Save to Environment
1. Copy this URL to your **`DATABASE_URL`** variable.
2. You will provide this when running `pnpm argo:setup`.

## 4. (Optional) Enable Branching
Neon allows you to create branches (like `dev`, `staging`). 
- For local development, using the `main` branch is fine.
- For production, we recommend creating a `release` branch in Neon and updating the Cloudflare Workers secrets for your production deployment.
