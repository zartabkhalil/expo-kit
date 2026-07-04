const ora = require("ora");
const chalk = require("chalk");
const execa = require("execa");
const fs = require("fs-extra");
const path = require("path");
const logger = require("../utils/logger");

const TEMPLATE_REPO = "https://github.com/zartabkhalil/rn-template.git";

async function cloneTemplate(answers) {
  const { projectName } = answers;
  const targetPath = path.join(process.cwd(), projectName);

  // Check folder doesn't already exist
  if (await fs.pathExists(targetPath)) {
    logger.error(
      `Folder "${projectName}" already exists. Choose a different name.`,
    );
    process.exit(1);
  }

  const spinner = ora(`Cloning template into ${projectName}...`).start();

  try {
    await execa("git", ["clone", TEMPLATE_REPO, projectName]);
    spinner.succeed(chalk.green("Template cloned"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to clone template"));
    logger.error(error.message);
    process.exit(1);
  }

  return targetPath;
}

module.exports = { cloneTemplate, TEMPLATE_REPO };
