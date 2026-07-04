const ora = require("ora");
const chalk = require("chalk");
const fs = require("fs-extra");
const path = require("path");
const logger = require("../utils/logger");

// ─── Module definitions ────────────────────────────────────────
// Add new modules here as the toolkit grows
const MODULE_REGISTRY = {
  auth: {
    folder: "auth",
    deps: [
      "expo-secure-store",
      "react-hook-form",
      "@hookform/resolvers",
      "zod",
    ],
  },
  redux: {
    folder: "redux",
    deps: ["@reduxjs/toolkit", "react-redux"],
  },
};

async function configureModules(answers, targetPath) {
  const { selectedModules } = answers;
  const modulesPath = path.join(targetPath, "src", "modules");
  const packageJsonPath = path.join(targetPath, "package.json");

  const spinner = ora("Configuring modules...").start();

  try {
    const depsToRemove = [];

    for (const [moduleName, moduleConfig] of Object.entries(MODULE_REGISTRY)) {
      const modulePath = path.join(modulesPath, moduleConfig.folder);
      const isSelected = selectedModules.includes(moduleName);
      const exists = await fs.pathExists(modulePath);

      if (!isSelected && exists) {
        // Remove module folder
        await fs.remove(modulePath);
        logger.step(`removed module: ${moduleName}`);

        // Queue dependencies for removal
        depsToRemove.push(...moduleConfig.deps);
      }

      if (isSelected) {
        logger.step(`included module: ${moduleName}`);
      }
    }

    // Remove unused dependencies from package.json
    if (depsToRemove.length > 0) {
      const packageJson = await fs.readJson(packageJsonPath);

      depsToRemove.forEach((dep) => {
        if (packageJson.dependencies[dep]) {
          delete packageJson.dependencies[dep];
          logger.step(`removed dep: ${dep}`);
        }
      });

      await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });
    }

    spinner.succeed(chalk.green("Modules configured"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to configure modules"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { configureModules, MODULE_REGISTRY };
