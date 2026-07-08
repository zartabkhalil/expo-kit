const path = require("path");
const { askQuestions } = require("./prompts");
const { cloneTemplate } = require("./steps/clone");
const { configureApp } = require("./steps/configure");
const { resetGit } = require("./steps/git");
const { configureModules } = require("./steps/modules");
const { installDependencies } = require("./steps/install");
const { updatePackageName } = require("./steps/packageName");
const logger = require("./utils/logger");

async function run() {
  // ─── Welcome ───────────────────────────────────────────────
  logger.welcome();

  // ─── Step 1: Ask questions ─────────────────────────────────
  const answers = await askQuestions();

  // ─── Compute target path ───────────────────────────────────
  const targetPath = path.join(process.cwd(), answers.projectName);

  // ─── Step 2: Clone template ────────────────────────────────
  await cloneTemplate(answers, targetPath);

  // ─── Step 3: Configure app.json ───────────────────────────
  await configureApp(answers, targetPath);

  // ─── Step 4: Reset git history ─────────────────────────────
  await resetGit(answers, targetPath);

  // ─── Step 5: Configure modules ─────────────────────────────
  await configureModules(answers, targetPath);

  // ─── Step 6: Update Package name  ─────────────────────────────
  await updatePackageName(answers, targetPath); // ← new step, runs last

  // ─── Step 7: Install dependencies ─────────────────────────
  await installDependencies(answers, targetPath);

  // ─── Done ──────────────────────────────────────────────────
  logger.success(answers);
}

run();
