const ora = require("ora");
const chalk = require("chalk");
const fs = require("fs-extra");
const path = require("path");
const logger = require("../utils/logger");

async function configureApp(answers, targetPath) {
  const { projectName, bundleId } = answers;

  const spinner = ora("Updating app name and bundle ID...").start();

  try {
    const appJsonPath = path.join(targetPath, "app.json");
    const appJson = await fs.readJson(appJsonPath);

    // Update app name
    appJson.expo.name = projectName;
    appJson.expo.slug = projectName;
    appJson.expo.scheme = projectName;

    // Update bundle ID
    appJson.expo.ios.bundleIdentifier = bundleId;
    appJson.expo.android.package = bundleId;

    await fs.writeJson(appJsonPath, appJson, { spaces: 2 });
    spinner.succeed(chalk.green("app.json updated"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to update app.json"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { configureApp };
