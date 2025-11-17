# React + TypeScript + Vite


This is a small personal portfolio built with React, TypeScript and Vite. It includes a simple router (`react-router-dom`) with pages under `src/pages/` and a `Navbar` component in `src/components/`.

### Quick commands (Windows PowerShell)

Run dev server (development):

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
```

Preview production build locally:

```powershell
npm run preview
```

Notes:
- If you use Tailwind CSS or other tooling, ensure `tailwind.config.js` and PostCSS files are present. This project uses utility classes in components (e.g., `bg-gray-800`) so you may already have Tailwind configured or be relying on custom CSS.
- If you want, I can add a short `package.json` scripts check and verify the dev server runs on your machine.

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
