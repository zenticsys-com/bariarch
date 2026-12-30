import js from '@eslint/js'
import next from '@next/eslint-plugin-next'
import { defineConfig, globalIgnores } from 'eslint/config'
import ts from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'coverage/**']),
  js.configs.recommended,
  ts.configs.recommended,
  next.configs['core-web-vitals'],
])
