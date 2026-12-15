// ESLint runs only @shadcn/lint, the design system linter. svelte-check covers types and Svelte compiler warnings.
import { plugin as shadcn } from '@shadcn/lint'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import { defineConfig } from 'eslint/config'
import svelteParser from 'svelte-eslint-parser'

// Registered without rules: shadcn-svelte components ship `eslint-disable @typescript-eslint/...` comments, which fail when the plugin is unknown.
const plugins = { shadcn, '@typescript-eslint': tsPlugin }

const designSystemRules = {
  'shadcn/no-restyle': ['error', { allow: ['layout'] }],
  'shadcn/no-raw-colors': 'error',
  'shadcn/no-arbitrary-values': ['error', { allow: ['layout'] }],
  'shadcn/no-inline-styles': 'error',
  'shadcn/require-static-classes': 'error',
  'shadcn/no-unknown-classes': 'error',
}

export default defineConfig([
  { ignores: ['dist/'] },
  { linterOptions: { reportUnusedDisableDirectives: 'off' } },
  {
    files: ['**/*.svelte'],
    languageOptions: { parser: svelteParser, parserOptions: { parser: tsParser } },
    plugins,
    rules: designSystemRules,
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: { parser: tsParser },
    plugins,
    rules: designSystemRules,
  },
  {
    // Components own their look, and stock shadcn-svelte components use inline styles and marker classes. Only raw colors stay checked.
    files: ['src/lib/components/ui/**'],
    rules: {
      'shadcn/no-restyle': 'off',
      'shadcn/no-arbitrary-values': 'off',
      'shadcn/no-inline-styles': 'off',
      'shadcn/require-static-classes': 'off',
      'shadcn/no-unknown-classes': 'off',
    },
  },
])
