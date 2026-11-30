# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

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

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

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

## Real-estate AI assistant

The browser sends chat requests to the FastAPI service. Keep the Groq API key
only in `assistant_service/.env`; never put it in a `VITE_*` variable.

1. Copy `assistant_service/.env.example` to `assistant_service/.env` and set
   `GROQ_API_KEY` from your Groq account.
2. Install and start the service from the repository root:

   ```powershell
   py -m venv assistant_service\.venv
   & assistant_service\.venv\Scripts\python.exe -m pip install -r assistant_service\requirements.txt
   & assistant_service\.venv\Scripts\python.exe -m uvicorn assistant_service.app.main:app --reload --port 8001
   ```

3. Copy `.env.example` to `.env` in the repository root and start the Vite app.
   The assistant uses `http://127.0.0.1:8001` by default; change
   `VITE_ASSISTANT_API_URL` only if the service runs elsewhere. Start the
   frontend with `npm run dev`.

The assistant understands natural Syrian coastal Arabic. Each browser request
includes a bounded snapshot of up to 20 active public listings, without owner
contact details or exact addresses. The snapshot can be stale, so the assistant
will not guarantee current prices or availability. The built-in per-IP rate
limit is in-memory; before public deployment, add authentication and a
distributed rate limiter at the API gateway or service.
