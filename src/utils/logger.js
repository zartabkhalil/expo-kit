const chalk = require("chalk");

const logger = {
  welcome() {
    console.log(chalk.bold.blue("Welcome to create-rn-app 🚀"));
    console.log(chalk.gray("Setting up your React Native project...\n"));
  },

  step(message) {
    console.log(chalk.gray(`  ${message}`));
  },

  success(answers) {
    console.log("\n" + chalk.bold.green("✔ Project ready!"));
    console.log(chalk.gray("─────────────────────────────────────"));
    console.log(chalk.white("  Modules installed:"));
    if (answers.selectedModules.length === 0) {
      console.log(chalk.gray("  none — base template only"));
    } else {
      answers.selectedModules.forEach((m) =>
        console.log(chalk.cyan(`  ✔ ${m}`)),
      );
    }
    console.log(chalk.gray("─────────────────────────────────────"));
    console.log(chalk.white("  Next steps:"));
    console.log(chalk.cyan(`  cd ${answers.projectName}`));
    console.log(chalk.cyan("  npx expo start --ios"));
    console.log(chalk.gray("─────────────────────────────────────\n"));
    console.log(chalk.gray("  note: installed with --legacy-peer-deps"));
    console.log(chalk.gray("  run: npx expo install --fix if needed\n"));
  },

  error(message) {
    console.log(chalk.red(`✖ ${message}`));
  },
};

module.exports = logger;
