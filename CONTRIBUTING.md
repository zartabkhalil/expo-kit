# Contributing to expo-kit

Thank you for your interest in contributing. This document explains how to work with this repository.

---

## What is expo-kit

`expo-kit` is a Node.js CLI tool that scaffolds React Native + Expo projects from the `rn-template`. It asks the user what modules they need and configures the project automatically.

---

## Repository structure

```
expo-kit/
├── bin/
│   └── index.js          ← entry point, just runs the CLI
├── src/
│   ├── index.js          ← orchestrator, calls steps in order
│   ├── prompts.js        ← all user questions
│   ├── steps/
│   │   ├── clone.js      ← git clone template
│   │   ├── configure.js  ← update app.json
│   │   ├── git.js        ← reset git history
│   │   ├── modules.js    ← remove unselected modules + deps
│   │   └── install.js    ← npm install
│   └── utils/
│       └── logger.js     ← colored terminal output helpers
```

---

## Before you start

1. Fork the repository
2. Clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/expo-kit.git
cd expo-kit
```

3. Install dependencies:

```bash
npm install
```

4. Link locally to test:

```bash
npm link
expo-kit
```

---

## How to contribute

### Fixing a bug

1. Branch off `main`:

```bash
git checkout -b fix/your-fix-name
```

2. Make your fix
3. Test with `npm link` and `expo-kit`
4. Open a PR to `main`

### Adding a new module to the CLI

When a new module is added to `rn-template` the CLI needs to know about it.

1. Branch off `main`:

```bash
git checkout -b feat/add-module-name
```

2. Add the module to `MODULE_REGISTRY` in `src/steps/modules.js`:

```js
const MODULE_REGISTRY = {
  // existing modules...
  yourModule: {
    folder: "your-module",
    deps: ["package-one", "package-two"],
  },
};
```

3. Add the module choice to `src/prompts.js`:

```js
choices: [
  { name: 'auth',       message: 'Auth — email + password login' },
  { name: 'redux',      message: 'Redux — state management' },
  { name: 'yourModule', message: 'Your Module — short description' },
],
```

4. Test the full flow:

```bash
npm link
expo-kit
# select your new module
# verify project scaffolds correctly
# verify module folder exists
# verify unselected module folder is removed
```

5. Open a PR to `main`

### Adding a new CLI step

If you want to add a new step to the scaffold process:

1. Create `src/steps/your-step.js`:

```js
const ora = require("ora");
const chalk = require("chalk");
const logger = require("../utils/logger");

async function yourStep(answers, targetPath) {
  const spinner = ora("Doing something...").start();
  try {
    // your logic here
    spinner.succeed(chalk.green("Done"));
  } catch (error) {
    spinner.fail(chalk.red("Failed"));
    logger.error(error.message);
    process.exit(1);
  }
}

module.exports = { yourStep };
```

2. Import and call it in `src/index.js`:

```js
const { yourStep } = require("./steps/your-step");

async function run() {
  // ...existing steps
  await yourStep(answers, targetPath);
  // ...
}
```

3. Test with `npm link`
4. Open a PR to `main`

---

## Code standards

**Every step file must:**

- Accept `(answers, targetPath)` as parameters
- Use `ora` for spinner feedback
- Use `chalk` for colored output
- Use `logger` for consistent messaging
- Call `process.exit(1)` on failure
- Never throw unhandled errors

**General rules:**

- CommonJS only — use `require()` not `import`
- No TypeScript — keep it plain JavaScript
- Keep each step file focused on one job
- Add a comment block at the top of each new file explaining what it does

---

## Commit message format

```
feat: add analytics module support
fix: handle missing app.json gracefully
docs: update contributing guide
chore: bump chalk to 5.x
refactor: simplify module registry
```

---

## Testing your changes

Always test the full scaffold flow before opening a PR:

```bash
# link locally
npm link

# remove any previous test project
rm -rf testapp

# run the CLI
expo-kit

# verify the project works
cd testapp
npx expo start --ios
```

Test with:

- No modules selected
- Only auth selected
- Only redux selected
- Both modules selected

---

## Publishing (maintainer only)

After merging a PR:

```bash
git checkout main
git pull
npm version patch   # or minor or major
npm publish --access public
```

---

## Reporting bugs

Open a GitHub issue with:

- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Node.js version
- npm version
- Operating system

---

## Suggesting features

Open a GitHub issue with:

- What problem it solves
- How you'd expect the CLI to behave
- Any examples or references

---

## Questions

Open a GitHub discussion or issue — we're happy to help.
