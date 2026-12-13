import { execSync } from "node:child_process";
import { existsSync, renameSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const treRoot = join(__dirname, "..");

const defaultJobHunter =
  process.env.JOB_HUNTER_ROOT ??
  "C:\\Users\\habit\\Desktop\\linked - Cópia (4) - Cópia";

const frontend = join(defaultJobHunter, "frontend");
const jsonPath = join(treRoot, "src", "content", "cv.generated.json");

if (!existsSync(jsonPath)) {
  console.error("[render-public-pdf] Missing", jsonPath, "- run curate-cv first.");
  process.exit(1);
}

if (!existsSync(frontend)) {
  console.error("[render-public-pdf] JOB_HUNTER_ROOT frontend not found:", frontend);
  process.exit(1);
}

const pdfOut = join(treRoot, "public", "Vadym_Alyekseyenko_CV.pdf");
// Only replace the public download after the complete validation suite passes.
const pending = `${pdfOut}.${process.pid}.tmp`;
try {
  execSync("npx vitest run src/__tests__/export-public-site-pdf.test.ts", {
    cwd: frontend,
    stdio: "inherit",
    env: {
      ...process.env,
      CV_SITE_ROOT: resolve(treRoot),
      CV_PUBLIC_PDF_PATH: pending,
    },
  });
  renameSync(pending, pdfOut);
} finally {
  rmSync(pending, { force: true });
}

console.log("[render-public-pdf] Wrote", pdfOut);