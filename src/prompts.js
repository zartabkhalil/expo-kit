const { prompt } = require("enquirer");

async function askQuestions() {
  const answers = await prompt([
    {
      type: "input",
      name: "projectName",
      message: "Project name?",
      initial: "my-app",
      validate(value) {
        if (!value) return "Project name is required";
        if (!/^[a-z0-9-]+$/.test(value))
          return "Only lowercase letters, numbers and hyphens";
        return true;
      },
    },
    {
      type: "input",
      name: "bundleId",
      message: "Bundle ID?",
      initial: "com.yourname.myapp",
      validate(value) {
        if (!value) return "Bundle ID is required";
        if (!/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/.test(value))
          return "Must be like com.yourname.appname";
        return true;
      },
    },
    {
      type: "multiselect",
      name: "selectedModules",
      message: "Which modules do you need?",
      choices: [
        { name: "auth", message: "Auth — email + password login" },
        { name: "redux", message: "Redux — state management" },
      ],
      hint: "(Space to select, Enter to confirm)",
    },
  ]);

  return answers;
}

module.exports = { askQuestions };
