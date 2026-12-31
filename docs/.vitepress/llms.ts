import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { apiId, manualId } from './api-id.ts'
import { componentGroups, krdsGuides } from './component-groups.ts'
import { pageDescription } from './pages.ts'
import { componentApis } from './theme/component-meta.data.ts'
import type { ComponentApi } from './theme/component-meta.data.ts'

// 검색과 AI 문서에서 동일한 소스 타입을 한 번만 분석한다.
let cached: Promise<Record<string, ComponentApi>> | undefined
export function loadApi(srcDir: string) {
  return (cached ??= readApi(srcDir))
}

async function readApi(srcDir: string) {
  const root = resolve(srcDir, '..')
  const sources = globSync('projects/krds-angular/src/lib/**/*.ts', { cwd: root })
    .map(file => resolve(root, file))
    .sort()
  const meta = (await componentApis(sources, true)) as Record<string, ComponentApi>
  return meta
}

function guidelines(srcDir: string) {
  const pkg = JSON.parse(readFileSync(resolve(srcDir, '../projects/krds-angular/package.json'), 'utf-8')) as {
    name: string
    version: string
    peerDependencies: Record<string, string>
  }
  const peers = Object.entries(pkg.peerDependencies)
    .map(([name, range]) => `${name} ${range}`)
    .join(', ')
  const source = readFileSync(resolve(srcDir, 'public/ai/guidelines.md'), 'utf-8')
  const rules = source.replace('\n', `\n\n> 문서 기준 패키지 ${pkg.name}@${pkg.version} · 호환 범위 ${peers}\n`)
  const examples = ['Application.ts', 'modal/Basic.ts'].map(file => {
    const code = readFileSync(resolve(srcDir, 'components/demos', file), 'utf-8').trimEnd()
    return ['```ts', code, '```'].join('\n')
  })
  return [rules.trimEnd(), ...examples].join('\n\n') + '\n'
}

/** Cursor 규칙 파일: 항상 적용되도록 frontmatter를 붙인 지침 (원본은 docs/public/ai/guidelines.md 하나) */
const cursorRule = (srcDir: string) =>
  `---\ndescription: KRDS Angular(@krds.ui/angular)로 화면을 만들 때 따를 지침\nalwaysApply: true\n---\n\n${guidelines(srcDir)}`

/**
 * 개발 서버와 정적 빌드에서 같은 AI 문서를 제공한다.
 * - llms.txt: 문서 목차와 설명 (llmstxt.org 형식)
 * - llms-full.txt: 가이드와 컴포넌트 문서 전체 (예제 코드와 API 표 포함)
 * - ai/krds-angular.mdc: Cursor 규칙 파일
 */
export async function aiFiles(srcDir: string, siteUrl: string) {
  const output = new Map<string, string>()
  const root = resolve(srcDir, '..')
  const files = componentGroups.flatMap(group => group.pages.map(([, slug]) => `components/${slug}.md`))
  const meta = await loadApi(srcDir)

  const link = (file: string) => `${siteUrl}/${file.replace(/\.md$/, '')}`
  const guides = [
    ['시작하기', 'guide/getting-started.md'],
    ['민원 신청서 만들기', 'guide/application.md'],
    ['로그인 폼과 오류 처리', 'guide/login.md'],
    ['데이터 조회와 재시도', 'guide/data-lookup.md'],
    ['다단계 신청서 만들기', 'guide/multi-step.md'],
    ['AI로 개발하기', 'guide/ai.md'],
    ['자주 묻는 질문', 'guide/faq.md']
  ]

  const pkg = JSON.parse(readFileSync(resolve(root, 'projects/krds-angular/package.json'), 'utf-8'))
  const overview = [
    '# KRDS Angular',
    '',
    '> 대한민국 정부 디자인 시스템(KRDS)을 사용하는 Initializer Team의 Angular 커뮤니티 라이브러리입니다.',
    '',
    `- 문서 기준 패키지: ${pkg.name}@${pkg.version}`,
    `- Angular 지원 범위: ${pkg.peerDependencies['@angular/core']}`,
    `- 설치: npm install ${pkg.name}`,
    `- npm: https://www.npmjs.com/package/${pkg.name}`,
    '- [KRDS 공식 컴포넌트 목록](https://www.krds.go.kr/html/site/component/component_summary.html)',
    '- 소스와 변경 이력: https://github.com/Initializer-org/krds-angular',
    '- 설치와 import에는 저장소 이름 대신 @krds.ui/angular를 사용합니다.'
  ]
  // 화면에 표시하는 공식 KRDS 가이드와 동일한 출처를 두 AI 문서에 포함한다.
  const sourcesFor = (file: string) => {
    const slug = /^components\/(.+)\.md$/.exec(file)?.[1]
    return Object.entries(slug ? (krdsGuides[slug] ?? {}) : {})
      .map(([name, code]) => `[KRDS ${name}](https://www.krds.go.kr/html/site/component/component_${code}.html)`)
      .join(' · ')
  }
  // 문서별 기준 URL을 잃는 통합본에서도 질문과 API를 바로 인용할 수 있게 한다.
  const sections = (file: string) => {
    const source = readFileSync(resolve(srcDir, file), 'utf-8').replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
    const questions = Array.from(
      source.matchAll(/^## (.+\?) \{#([a-z0-9-]+)\}$/gm),
      ([, question, id]) => `[${question}](${link(file)}#${id})`
    )
    return { questions, hasApi: /^## API$/m.test(source) }
  }
  const references = (file: string, indexOnly = false) => {
    const { questions, hasApi } = sections(file)
    if (file.startsWith('guide/')) return questions.map(item => `- ${item}`).join('\n')
    if (!file.startsWith('components/')) return ''
    const url = link(file)
    return [...questions, ...(hasApi ? [`[API](${url}?tab=api)`] : []), indexOnly && `[Markdown](${siteUrl}/ai/${file})`, sourcesFor(file)]
      .filter(Boolean)
      .join(' · ')
  }
  const index = [
    ...overview,
    '',
    `- 전체 문서: ${siteUrl}/llms-full.txt`,
    `- AI 개발 지침: ${siteUrl}/ai/guidelines.md`,
    '',
    '## 가이드',
    '',
    ...guides.flatMap(([text, file]) => [
      `- [${text}](${link(file)}): ${pageDescription(resolve(srcDir, file)) ?? ''}`,
      `  - [Markdown](${siteUrl}/ai/${file})`,
      ...sections(file).questions.map(item => `  - ${item}`)
    ]),
    '',
    '## 컴포넌트',
    '',
    `- [컴포넌트 목록과 예제](${siteUrl}/components/)`,
    ...componentGroups.flatMap(group => [
      '',
      `### ${group.text}`,
      '',
      ...group.pages.map(([name, slug]) =>
        `- [${name}](${link(`components/${slug}.md`)}): ${pageDescription(resolve(srcDir, `components/${slug}.md`)) ?? ''} ${references(`components/${slug}.md`, true)}`.trimEnd()
      )
    ])
  ]

  const full = [overview.join('\n')]
  for (const file of [...guides.map(([, file]) => file), ...files]) {
    const body = toPlain(resolve(srcDir, file), meta, link(file))
    const article = `원문: ${link(file)}\n${references(file)}\n${body}`
    full.push(article)
    output.set(`ai/${file}`, `${pkg.name}@${pkg.version}\n\n${article}\n`)
  }
  output.set('ai/guidelines.md', guidelines(srcDir))
  output.set('llms.txt', `${index.join('\n')}\n`)
  output.set('llms-full.txt', `${full.join('\n\n---\n\n')}\n`)
  output.set('ai/krds-angular.mdc', cursorRule(srcDir))
  return output
}

export async function writeAiFiles(srcDir: string, outDir: string, siteUrl: string) {
  for (const [file, content] of await aiFiles(srcDir, siteUrl)) {
    const target = resolve(outDir, file)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
}

const reference = (url: string, component: string, kind: string, name: string) => `[링크](${url}?tab=api#${apiId(component, kind, name)})`

const cell = (text = '') => text.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ') || '-'

const apiTables = (url: string, component: string, api: ComponentApi) =>
  [
    ...(api.selector ? [`선택자: ${api.selector}`, ''] : []),
    ...(api.inputs.length
      ? [
          '### Inputs',
          '',
          '| 이름 | 타입 | 기본값 | 설명 | 원문 |',
          '| --- | --- | --- | --- | --- |',
          ...api.inputs.map(
            p =>
              `| ${p.twoWay ? `[(${p.name})]` : p.name}${p.required ? ' (필수)' : ''} | ${cell(p.type)} | ${cell(p.default)} | ${cell(p.description)} | ${reference(url, component, 'input', p.name)} |`
          ),
          ''
        ]
      : []),
    ...(api.outputs.length
      ? [
          '### Outputs',
          '',
          '| 이벤트 | 타입 | 설명 | 원문 |',
          '| --- | --- | --- | --- |',
          ...api.outputs.map(
            p => `| ${p.name} | ${cell(p.type)} | ${cell(p.description)} | ${reference(url, component, 'output', p.name)} |`
          ),
          ''
        ]
      : []),
    ...(api.methods.length
      ? [
          '### Methods',
          '',
          '| 메서드 | 시그니처 | 설명 | 원문 |',
          '| --- | --- | --- | --- |',
          ...api.methods.map(
            p => `| ${p.name} | ${cell(p.signature)} | ${cell(p.description)} | ${reference(url, component, 'method', p.name)} |`
          ),
          ''
        ]
      : []),
    api.types ?? ''
  ].join('\n')

/** 문서 마크다운을 AI가 읽을 평문 마크다운으로: 스크립트·예제 띄우기 태그를 빼고, 예제 파일과 API 표를 펼친다 */
const toPlain = (file: string, meta: Record<string, ComponentApi>, url: string) => {
  let inFence = false
  let inApi = false
  const lines = readFileSync(file, 'utf-8')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    // 문서 맨 앞의 데모 import만 제거한다. 본문·코드 예제 속 <script setup>은 보존한다.
    .replace(/^\s*<script setup(?:\s[^>]*)?>[\s\S]*?<\/script>\s*/, '')
    .split('\n')
    .flatMap(line => {
      if (line.startsWith('```')) inFence = !inFence
      if (inFence) return [line]
      if (line === '## API') inApi = true
      const field = inApi && line.match(/^\|\s*`([^`]+)`/)
      if (field) return [line.replace(field[0], `${field[0]} [링크](${url}?tab=api#${manualId(file, field[1])})`)]
      const snippet = line.match(/^<<< (\.{1,2}\/\S+\.ts)$/)
      if (snippet) return ['```ts', readFileSync(resolve(dirname(file), snippet[1]), 'utf-8').trimEnd(), '```']
      const api = line.match(/^<ComponentApi name="(\w+)" \/>$/)
      if (api) {
        if (!meta[api[1]]) throw new Error(`API 누락: ${api[1]} (${file})`)
        return [apiTables(url, api[1], meta[api[1]])]
      }
      // 예제를 화면에 띄우는 태그(<div class="demo …">, <DemoFrame />, 그 밖의 문서 전용 컴포넌트)와 ::: 컨테이너 표시는 뺀다
      if (/^\s*<(div class="demo|DemoFrame|[A-Z]\w*[\s/>])/.test(line) || line.startsWith(':::')) return []
      // 코드 안의 예시 주소는 보존하고 일반 링크와 내려받기 링크는 원문 기준으로 해석한다.
      return [
        line.replace(/`[^`]*`|\]\(([^)\s]+)\)|href="([^"]+)"/g, (match, markdown?: string, html?: string) => {
          const href = markdown ?? html
          if (!href || /^[a-z][a-z\d+.-]*:/i.test(href)) return match
          const absolute = new URL(href, url).href
          return markdown ? `](${absolute})` : `href="${absolute}"`
        })
      ]
    })
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
