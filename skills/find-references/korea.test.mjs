// Live check that each Korean source still answers with an image, a title and a page. Run: node korea.test.mjs
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = mkdtempSync(join(tmpdir(), 'korea-'))
try {
  const log = execFileSync('node', [fileURLToPath(new URL('./find.mjs', import.meta.url)), 'korea', '한글', dir], { encoding: 'utf8' })
  const got = JSON.parse(readFileSync(join(dir, 'results.json'), 'utf8'))
  for (const source of ['디자인플러스', '타이포그래피 서울', '국립중앙박물관', '국가유산청']) {
    const count = Number(log.match(new RegExp(`${source}: (\\d+)`))?.[1])
    assert.ok(count > 0, `${source}: ${log.match(new RegExp(`${source}: [^·]*`))?.[0]}`)
    assert.equal(got.filter((x) => x.via.startsWith(source)).length, count, `${source}: images were dropped from the sheet`)
  }
  for (const x of got) assert.ok(x.title && !/[<>]|&#?\w+;/.test(x.title) && /^https:/.test(x.url) && /^https:/.test(x.image), JSON.stringify(x))
  console.log(`ok, ${got.length} results`)
} finally {
  rmSync(dir, { recursive: true, force: true })
}
