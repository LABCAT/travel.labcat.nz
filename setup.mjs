import fs from "node:fs";
import { execSync } from "node:child_process";
import path from "node:path";
import readline from "node:readline/promises";

const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function setup() {
  console.log("\n🛰️ ARGO | Project Setup Initiated...");
  console.log("---------------------------------------");

  // 0. Node version check (.nvmrc)
  if (fs.existsSync("nvmrc")) {
    const requiredVersion = fs.readFileSync("nvmrc", "utf-8").trim();
    if (!process.version.startsWith(`v${requiredVersion}`)) {
      console.warn(
        `⚠️ WARNING: You are running Node ${process.version}, but .nvmrc requires v${requiredVersion}.`
      );
      console.warn(`👉 Please run 'nvm use' before proceeding.\n`);
      const ignoreVersion = await rl.question(
        "Would you like to continue anyway? (y/n): "
      );
      if (ignoreVersion.toLowerCase() !== "y") {
        rl.close();
        process.exit(1);
      }
    } else {
      console.log(`✅ Correct Node version detected: ${process.version}`);
    }
  }

  // 1. Create base directories
  const dirs = ["apps", "packages"];
  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      console.log(`📁 Creating ${dir}/ directory...`);
      fs.mkdirSync(dir);
    }
  });

  // 2. Interactive .env setup
  let shouldConfigure = false;
  const envPath = ".env";
  const envExists = fs.existsSync(envPath);

  if (envExists) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    const isPlaceholder = envContent.includes("your_account_id") || envContent.includes("your_api_token");

    if (isPlaceholder) {
      console.log("\n⚠️  Detected placeholder values in .env. Configuration required.");
      shouldConfigure = true;
    } else {
      console.log("\n⏭️  .env file already exists with actual values.");
      const reconfigure = await rl.question(
        "Would you like to re-configure anyway? (y/n): "
      );
      if (reconfigure.toLowerCase() === "y") {
        shouldConfigure = true;
      }
    }
  } else {
    console.log("\n📄 Setting up .env file...");
    const configureEnv = await rl.question(
      "Would you like to enter your environment variables now? (y/n): "
    );
    if (configureEnv.toLowerCase() === "y") {
      shouldConfigure = true;
    } else {
      console.log("📄 Creating .env from .env.example (manual edit required)...");
      fs.copyFileSync(".env.example", ".env");
      console.log("✅ .env created. Don't forget to fill in your keys!");
    }
  }

  if (shouldConfigure) {
    const dbUrl = await rl.question(
      "Enter your Neon DATABASE_URL (see docs/02): "
    );
    const cloudflareId = await rl.question(
      "Enter CLOUDFLARE_ACCOUNT_ID (see docs/01): "
    );
    const cloudflareToken = await rl.question(
      "Enter CLOUDFLARE_API_TOKEN (see docs/01): "
    );
    const r2Id = await rl.question(
      "Enter R2_ACCESS_KEY_ID (see docs/01): "
    );
    const r2Secret = await rl.question(
      "Enter R2_SECRET_ACCESS_KEY (see docs/01): "
    );
    const r2Bucket = await rl.question(
      "Enter R2_BUCKET_NAME (default: argo-assets): "
    );

    const envContent = `# 🛰️ ARGO | Managed Environment File

# --- Database (Neon / Postgres) ---
DATABASE_URL="${dbUrl}"

# --- Cloudflare Auth ---
CLOUDFLARE_ACCOUNT_ID="${cloudflareId}"
CLOUDFLARE_API_TOKEN="${cloudflareToken}"

# --- Cloudflare R2 ---
R2_ACCESS_KEY_ID="${r2Id}"
R2_SECRET_ACCESS_KEY="${r2Secret}"
R2_BUCKET_NAME="${r2Bucket || "argo-assets"}"

# --- Application ---
NODE_ENV="development"
PORT=3000
PUBLIC_BASE_URL="http://localhost:5173"
`;
    fs.writeFileSync(".env", envContent);
    console.log("✅ .env created successfully with your credentials.");
  }

  // 3. Install dependencies (PNPM)
  console.log("\n📦 Installing dependencies...");
  try {
    execSync("pnpm install", { stdio: "inherit" });
    console.log("✅ Dependencies installed.");
  } catch (error) {
    console.error("❌ Failed to install dependencies. Is PNPM installed?");
    process.exit(1);
  }

  // 4. Welcome message
  console.log("\n🚀 ARGO | Setup Complete!");
  console.log("----------------------------");
  console.log("1. Check .env if you need to make changes.");
  console.log("2. Refer to 'docs/' for infrastructure guidance.");
  console.log("3. Run 'pnpm dev' to start local development.");

  rl.close();
}

setup().catch((error) => {
  console.error("❌ Setup failed:", error);
  rl.close();
  process.exit(1);
});
