import { spawnSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

// API 표가 가리키는 컴포넌트·디렉티브·서비스의 선언 파일만 추적한다.
const declarations = new Map<string, string>()
function apiSources(root: string, name: string) {
  if (!declarations.size) {
    const lib = resolve(root, 'projects/krds-angular/src/lib')
    for (const file of globSync('**/*.ts', { cwd: lib })) {
      if (file.endsWith('.spec.ts')) continue
      const source = resolve(lib, file)
      for (const [, key] of readFileSync(source, 'utf8').matchAll(/\bclass\s+(\w+)/g)) declarations.set(key, source)
    }
  }
  const source = declarations.get(name)
  return source ? [source] : []
}

/** 본문에 삽입하는 예제와 API 표의 변경도 페이지·사이트맵·JSON-LD에 같은 시각으로 표시한다. */
export function includedLastUpdated(srcDir: string, file: string, updated?: number) {
  if (!updated || !/^(components|guide)\//.test(file)) return updated
  const page = resolve(srcDir, file)
  const root = resolve(srcDir, '..')
  const markdown = readFileSync(page, 'utf8')
  const files = new Set<string>()
  for (const [, snippet] of markdown.matchAll(/^<<<\s+(\.{1,2}\/[^\s#]+)/gm)) {
    files.add(resolve(dirname(page), snippet))
  }
  for (const [, name] of markdown.matchAll(/<ComponentApi name="(\w+)"/g)) {
    for (const source of apiSources(root, name)) files.add(source)
  }
  if (!files.size) return updated
  const result = spawnSync('git', ['log', '-1', '--format=%ct', '--', ...files], { cwd: root, encoding: 'utf8' })
  return result.status === 0 ? Math.max(updated, Number(result.stdout.trim()) * 1000) : updated
}
