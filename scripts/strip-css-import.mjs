import { readFileSync, writeFileSync } from 'node:fs'

const file = new URL('../dist/index.d.ts', import.meta.url)
const source = readFileSync(file, 'utf8')
writeFileSync(file, source.replace(/import ['"]\.\/styles\.css['"];\r?\n/, ''))
