import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';

export default defineConfig([
  {
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },

    extends: [importPlugin.flatConfigs.typescript],
    ignores: ['node_modules/**', 'android/**', 'ios/**'],
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
      },
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
          alwaysTryTypes: true,
        },
        node: true,
      },
    },
    rules: {
      /** Базовые правила **/
      '@typescript-eslint/no-explicit-any': 'error',
      /** Import plugin **/
      'import/no-cycle': 'error',
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/domain',
              from: './src',
              except: ['./domain'],
              message: 'В Domain импорт запрещен',
            },
            {
              target: './src/core',
              from: './src',
              except: ['./core'],
              message: 'В Core импорт запрещен',
            },
            {
              target: './src/data',
              from: './src',
              except: ['./data', './domain', './core'],
              message: 'В Data импорт разрешен из: domain, core',
            },
            {
              target: './src/infrastructure',
              from: './src',
              except: ['./infrastructure', './domain', './core'],
              message: 'В Infrastructure импорт разрешен из: domain, core',
            },
            {
              target: './src/presentation',
              from: './src',
              except: [
                './presentation',
                './domain',
                './core',
                './data',
                './di',
              ],
              message:
                'В Presentation импорт разрешен из: domain, core, data, di',
            },
          ],
        },
      ],
    },
  },
]);
