# @bug_hunter/expo-kit

A CLI tool to scaffold production-ready React Native + Expo projects in seconds.

[![npm version](https://badge.fury.io/js/@bug_hunter%2Fexpo-kit.svg)](https://www.npmjs.com/package/@bug_hunter/expo-kit)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## What it does

Instead of setting up navigation, theming, fonts, localization and auth from scratch on every project — `expo-kit` clones a production-ready base template and configures it for you in seconds.

```bash
npx @bug_hunter/expo-kit
```

---

## Usage

```bash
npx @bug_hunter/expo-kit
```

The CLI will ask:

```
? Project name? › my-app
? Bundle ID? › com.yourname.myapp
? Which modules do you need?
  ◉ Auth — email + password login
  ◯ Redux — state management
```

Then it will:

1. Clone the base template from GitHub
2. Update app name, slug, scheme in `app.json`
3. Update bundle ID for iOS and Android
4. Reset git history — fresh repo for your project
5. Remove modules you didn't select + their dependencies
6. Install dependencies

```
✔ Template cloned
✔ app.json updated
✔ Git history reset
✔ Modules configured
✔ Dependencies installed

✔ Project ready!
─────────────────────────────────────
  Modules installed:
  ✔ auth
─────────────────────────────────────
  Next steps:
  cd my-app
  npx expo start --ios
─────────────────────────────────────
```

---

## What's in the template

| Feature      | Details                                                          |
| ------------ | ---------------------------------------------------------------- |
| Navigation   | Expo Router (file-based) with Stack + Tabs pre-wired             |
| Theming      | Light / dark / system mode with manual override                  |
| Typography   | Material Design 3 type scale with dual font family support       |
| Localization | English, Arabic (RTL), French via i18next + expo-localization    |
| Icons        | SVG icons from Figma via react-native-svg-transformer            |
| Components   | ThemedText, ThemedView, ThemedButton, ThemedInput                |
| Demo screens | Visual reference for every base feature — delete before shipping |

---

## Available modules

| Module  | What it adds                                                          |
| ------- | --------------------------------------------------------------------- |
| `auth`  | Login, register, forgot password, token storage via expo-secure-store |
| `redux` | Redux Toolkit store, redux-persist, app slice, user slice             |

---

## Project structure

After scaffolding your project looks like this:

```
my-app/
├── app/                    # Expo Router screens
│   ├── index.tsx           # Entry point — auth gate
│   ├── _layout.tsx         # Root layout
│   ├── (tabs)/             # Bottom tab navigator
│   └── (demo)/             # Demo screens — delete before shipping
├── src/
│   ├── components/         # ThemedText, ThemedView, ThemedButton, ThemedInput
│   ├── constants/          # Colors, typography, spacing, icons
│   ├── context/            # ThemeContext
│   ├── hooks/              # useTheme, useLocale
│   ├── locales/            # en, ar, fr translation files
│   ├── modules/            # Installed modules (auth, redux)
│   ├── services/           # API and external services
│   ├── types/              # Global TypeScript types
│   └── utils/              # Helper functions
└── assets/
    ├── fonts/              # Custom font files
    └── images/             # SVG icons
```

---

## Requirements

- Node.js 18+
- Git
- Expo CLI
- iOS Simulator or Android Emulator

---

## Template repository

The base template is open source:
👉 [github.com/zartabkhalil/rn-template](https://github.com/zartabkhalil/rn-template.git)

---

## Contributing

Contributions are welcome. Please open an issue or PR on the template or CLI repo.

- CLI repo: [github.com/zartabkhalil/expo-kit](https://github.com/zartabkhalil/expo-kit.git)
- Template repo: [github.com/zartabkhalil/rn-template](https://github.com/zartabkhalil/rn-template.git)

---

## License

MIT — free to use in personal and commercial projects.
