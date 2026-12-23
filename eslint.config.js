//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  { ignores: ['src/routeTree.gen.ts', 'dist/**', '.output/**', 'eslint.config.js', 'vite.config.ts'] },
]
