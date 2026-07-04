const ora = require("ora");
const chalk = require("chalk");
const execa = require("execa");
const logger = require("../utils/logger");

async function installDependencies(answers, targetPath) {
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
