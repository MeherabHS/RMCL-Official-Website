import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

/** Same rules as `extends: ['next/core-web-vitals']` — required for ESLint 9 flat config. */
export default require('eslint-config-next/core-web-vitals')
