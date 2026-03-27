# 🛰️ ARGO | Project Manifesto (AGENTS.md)

Welcome, AI Partner. You are working on **Argo**, a premium 3D Travel Portfolio & SaaS Platform designed for the "Spaceship Perspective."

---

## 🚀 Vision
*   **The Experience:** An immersive 3D spaceship environment looking down on a high-fidelity Earth.
*   **The Goal:** Manage travels (photos/videos) through a 3D interface with automated GPS pinning.
*   **The Substrate:** "AI-First" code—clean, strictly typed, and built for performance.

---

## 🏗️ Technical Standards

### Core Stack (Bleeding Edge)
*   **Version Strategy:** Always use the latest stable versions for all dependencies and tools.
*   **Node.js:** 24+ (`.nvmrc`)
*   **Monorepo:** PNPM Workspaces (`apps/`, `packages/`)
*   **Package Manager:** 最新 (Latest) version of **PNPM** (currently 10+)
*   **Backend:** **Hono** (Detached API for SaaS scaling, deployed to Cloudflare Workers)
*   **Frontend:** **SvelteKit 2+ (Svelte 5 Runes)** + **Threlte 8+** + **Vite 8+**
*   **ORM:** **Drizzle ORM** (Connected to Neon/Postgres)
*   **Infrastructure:** **Cloudflare Pages / Workers / R2** (Everything on Cloudflare)

### Styling (Manual & Lean)
*   **Convention:** **BEM (Block Element Modifier)**
*   **Prefixing:** Use **`ag-`** for all classnames (e.g., `ag-hud__button--active`).
*   **CSS Variables:** Use **`--ag-`** for all tokens (e.g., `--ag-space-black`).
*   **Implementation:** SCSS inside Svelte components (no scoped CSS, use BEM instead).
*   **Performance:** Zero heavy UI libraries. Build primitives from scratch.

### Language
*   **TypeScript:** 6.0+ (Strict: `true`, no `any`, modern ESM).

---

## 🌿 Git Branching Strategy

This project follows a strict branching flow:
*   **`main`**: **Protected.** Production. Manual approval required for deployment.
*   **`uat`**: **Automated Deploys.** No direct commits. Testing environment.
*   **`release/*`**: **Automated Deploys.** Direct commits allowed. Deployment preparation.
*   **`feature/*`**: **Manual Deploys.** Feature development.
*   **`fix/*`**: **Manual Deploys.** Hotfixes.

---

## ⚡ Performance Goal (100 PageSpeed)
*   **LCP Magic:** Instant CSS/SVG placeholders before 3D engine boots.
*   **Deferred Hydration:** Only boot Three.js when absolutely necessary.
*   **Asset Triage:** Cloudflare R2 + WebP/KTX2 texture transformations.
*   **Worker Threads:** Run heavy 3D loops in `OffscreenCanvas` where possible.

---

## 🤖 Coordination & Handoff
*   **Antigravity (Lead):** Handles architecture, core logic, and complex tool usage.
*   **Cursor / Copilot:** Handles inline code completion, styling, and small refactors.
*   **Universal Tasks:** All instructions must be agent-agnostic. Check `.github/copilot-instructions.md` and `.cursorrules` for specific AI settings.
