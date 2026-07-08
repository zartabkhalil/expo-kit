const ora = require("ora");
const chalk = require("chalk");
const execa = require("execa");
const logger = require("../utils/logger");
const fs = require("fs-extra");
const path = require("path");

async function installDependencies(answers, targetPath) {
  // Strip any lockfiles/node_modules that came from the cloned template,
  // so the project always resolves dependencies fresh instead of trusting
  // a potentially stale/corrupted resolved tree from the template repo.

  await fs.remove(path.join(targetPath, "package-lock.json"));
  await fs.remove(path.join(targetPath, "yarn.lock"));
  await fs.remove(path.join(targetPath, "pnpm-lock.yaml"));
  await fs.remove(path.join(targetPath, "node_modules"));
  const spinner = ora("Installing dependencies...").start();

  try {
    await execa("npm", ["install", "--legacy-peer-deps"], { cwd: targetPath });
    spinner.succeed(chalk.green("Dependencies installed"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to install dependencies"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { installDependencies };
