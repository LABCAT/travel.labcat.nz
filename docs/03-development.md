# 🛰️ ARGO | Local Development Setup

Now that you have your infrastructure details, follow these steps:

## 1. Run Setup Script
```powershell
pnpm argo:setup
```
The script will interactively ask for all the credentials we gathered in the previous steps.
Choose **Yes** when prompted to enter credentials.

## 2. Install Project Dependencies
The setup script will handle `pnpm install` automatically.

## 3. Launch Development Server
```powershell
pnpm dev
```
Open [http://localhost:5173](http://localhost:5173) to see the Argo dashboard.

## 4. Run Migrations
If you have your database URL ready:
```powershell
pnpm --filter argo-db run db:push
```
This will push the local schema to Supabase for development.
