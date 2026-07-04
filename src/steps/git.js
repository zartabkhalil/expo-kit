const ora = require("ora");
const chalk = require("chalk");
const execa = require("execa");
const fs = require("fs-extra");
const path = require("path");
const logger = require("../utils/logger");

async function resetGit(answers, targetPath) {
  const { projectName } = answers;

  const spinner = ora("Resetting git history...").start();

  try {
    // Remove existing git history from template
    await fs.remove(path.join(targetPath, ".git"));

    // Init a fresh repo
    await execa("git", ["init"], { cwd: targetPath });
    await execa("git", ["add", "."], { cwd: targetPath });
    await execa(
      "git",
      ["commit", "-m", `init: ${projectName} created with create-rn-app`],
      { cwd: targetPath },
    );

    spinner.succeed(chalk.green("Git history reset"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to reset git history"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { resetGit };
