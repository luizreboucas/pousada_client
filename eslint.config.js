import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['src/api/contracts/generated.ts', 'dist/**', 'referencias/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['src/pages/**/*.tsx', 'src/components/**/*.tsx'],
    ignores: ['**/*.model.tsx', '**/*.test.tsx'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [{ name: 'react', importNames: ['useState', 'useEffect', 'useReducer', 'useContext', 'useMemo', 'useCallback', 'useRef', 'useSyncExternalStore'], message: 'Coloque comportamento no hook .model da UI.' }],
        patterns: [{ group: ['@tanstack/*', '**/api/**'], message: 'A UI acessa dados e TanStack somente pelo próprio model.' }],
      }],
    },
  },
);
