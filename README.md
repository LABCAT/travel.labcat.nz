# 🛰️ ARGO | 3D Travel Portfolio & SaaS Platform

Welcome to **Argo**, a premium 3D experience designed for the "Spaceship Perspective."

## 🚀 Vision
*   **The Experience:** An immersive 3D spaceship environment looking down on a high-fidelity Earth.
*   **The Goal:** Manage travels (photos/videos) through a 3D interface with automated GPS pinning.
*   **The Substrate:** "AI-First" code—clean, strictly typed, and built for performance.

## 🏗️ Quick Start

1.  **Clone the Repository**
2.  **Run Setup Script**
    ```bash
    pnpm argo:setup
    ```
    This script will:
    - Create a `.env` file from `.env.example`
    - Install project dependencies via `pnpm`
3.  **Fill in Environment Variables**
    Open `.env` and provide your Supabase/Cloudflare credentials.
4.  **Launch Local Dashboard**
    ```bash
    pnpm dev
    ```

## 🛠️ Technical Standards
*   **Node.js:** 24+ (`.nvmrc`)
*   **Package Manager:** 最新 (Latest) version of **PNPM** (currently 10+)
*   **Monorepo:** PNPM Workspaces (`apps/`, `packages/`)
*   **Backend:** **Hono** (Detached API for SaaS scaling, deployed to Cloudflare Workers)
*   **Frontend:** **SvelteKit 2+ (Svelte 5 Runes)** + **Threlte 7+**
*   **ORM:** **Drizzle ORM** (Connected to Neon / Postgres)
*   **Infrastructure:** **Cloudflare Pages / Workers / R2** (Everything on Cloudflare)

## 🎨 Design Aesthetics
Argo is built for visual excellence:
*   **BEM (Block Element Modifier)** convention for CSS.
*   **`ag-`** prefix for all CSS classes.
*   **`--ag-`** prefix for all CSS variables.
*   **Rich Aesthetics:** Vibrant colors, dark modes, glassmorphism, and dynamic animations.

## 🤖 Coordination & Handoff
This project is built for **human-agent pair programming**.
Review **AGENTS.md** for detailed AI-specific instructions.
Check out **.cursorrules** or **.github/copilot-instructions.md** for the best AI settings.
