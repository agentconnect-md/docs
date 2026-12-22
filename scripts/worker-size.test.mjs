import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'

const APP = resolve(import.meta.dirname, '../app')

test('route handlers load the content on demand, so the Worker carries one copy for all of them', () => {
  const handlers = readdirSync(APP, { recursive: true }).filter((file) => /(^|[\\/])(route|sitemap)\.ts$/.test(file))
  const using = handlers.filter((file) => readFileSync(join(APP, file), 'utf8').includes('@/lib/source'))
  assert.ok(using.length > 0)
  for (const file of using) assert.doesNotMatch(readFileSync(join(APP, file), 'utf8'), /from '@\/lib\/source'/, file)
})
