const ora = require("ora");
const chalk = require("chalk");
const fs = require("fs-extra");
const path = require("path");
const logger = require("../utils/logger");

async function updatePackageName(answers, targetPath) {
  const { projectName } = answers;
  const spinner = ora("Updating package name...").start();

  try {
    const packageJsonPath = path.join(targetPath, "package.json");
    const packageJson = await fs.readJson(packageJsonPath);
    packageJson.name = projectName;
    await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });
    spinner.succeed(chalk.green("package.json name updated"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to update package name"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { updatePackageName };
