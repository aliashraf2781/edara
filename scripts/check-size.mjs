import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const COMPONENT_LIMIT = 150
const OTHER_LIMIT = 100
const DATA_LIMIT = 250
const PRINT_STYLE = /(extract|statement)-styles\.ts$/

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

function limitFor(path) {
  if (path.endsWith('.tsx')) return COMPONENT_LIMIT
  if (path.endsWith('.i18n.ts') || path.endsWith('types.ts')) return DATA_LIMIT
  return OTHER_LIMIT
}

const offenders = walk('src')
  .filter((path) => /\.tsx?$/.test(path) && !PRINT_STYLE.test(path))
  .map((path) => ({ path, lines: readFileSync(path, 'utf8').split('\n').length }))
  .filter(({ path, lines }) => lines > limitFor(path))

for (const { path, lines } of offenders) console.log(`${lines}\t${limitFor(path)}\t${path}`)
console.log(`${offenders.length} file(s) over limit`)
process.exit(offenders.length ? 1 : 0)
