# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Build from a fresh worktree or clone

```bash
./scripts/build-with-buildberth.sh
```

This writes `dist/`, as `npm run build` does. It builds in a shared [BuildBerth](https://github.com/mylxsw/buildberth) slot, so a new worktree needs no `node_modules` of its own, and `npm ci` runs again only when `package.json`, the lockfile, `.npmrc`, npm settings, `NODE_ENV` or the Node/npm version change.

With a BuildBerth that has `--worktree`, uncommitted edits and new files under `src/` and `public/` are built too. An older one builds committed files only. The script says why and builds natively in your checkout instead when there is an untracked `.env*` or `.npmrc`, a change the slot cannot take, or no `buildberth` on `PATH`. That native build runs `npm ci` unless `node_modules` is still what this script installed from the same inputs, so switching the lockfile reinstalls and a hand-installed `node_modules` is replaced; a linked one is refused. The script takes no arguments. After a slot build it replaces only `dist/`, and refuses if that is a link. A failed build in the slot leaves the previous output and makes the next build reinstall. To force a reinstall, run `buildberth prune --project squirrel-homepage --days 0 --apply`.
