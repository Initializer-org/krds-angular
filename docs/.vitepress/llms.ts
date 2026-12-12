import { globSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { componentGroups, krdsGuides } from './component-groups.ts'
import { pageDescription } from './pages.ts'
import { componentApis } from './theme/component-meta.data.ts'
import type { ComponentApi } from './theme/component-meta.data.ts'

/** Cursor 규칙 파일: 항상 적용되도록 frontmatter를 붙인 지침 (원본은 docs/public/ai/guidelines.md 하나) */
export const cursorRule = (srcDir: string) =>
  `---\ndescription: KRDS Angular(@krds.ui/angular)로 화면을 만들 때 따를 지침\nalwaysApply: true\n---\n\n${readFileSync(resolve(srcDir, 'public/ai/guidelines.md'), 'utf-8')}`

/**
 * AI 도구용 파일을 빌드 결과에 쓴다.
 * - llms.txt: 문서 목차와 설명 (llmstxt.org 형식)
 * - llms-full.txt: 가이드와 컴포넌트 문서 전체 (예제 코드와 API 표 포함)
 * - ai/krds-angular.mdc: Cursor 규칙 파일
 */
export const writeAiFiles = async (srcDir: string, outDir: string, siteUrl: string) => {
  const root = resolve(srcDir, '..')
  const files = componentGroups.flatMap(group => group.pages.map(([, slug]) => `components/${slug}.md`))
  const sources = globSync('projects/krds-angular/src/lib/**/*.ts', { cwd: root })
    .map(file => resolve(root, file))
    .sort()
  const meta = (await componentApis(sources, true)) as Record<string, ComponentApi>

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
  const guideLinks = (file: string) => {
    const source = readFileSync(resolve(srcDir, file), 'utf-8').replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
    return Array.from(source.matchAll(/^## (.+\?) \{#([a-z0-9-]+)\}$/gm), ([, question, id]) => `- [${question}](${link(file)}#${id})`)
  }
  const references = (file: string) => {
    if (file.startsWith('guide/')) return guideLinks(file).join('\n')
    if (!file.startsWith('components/')) return ''
    const url = link(file)
    const hasApi = /^## API$/m.test(readFileSync(resolve(srcDir, file), 'utf-8'))
    return [
      `[사용 질문](${url}#usage-tip)`,
      `[구현 답변](${url}#implementation)`,
      ...(hasApi ? [`[API](${url}?tab=api)`] : []),
      sourcesFor(file)
    ]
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
      ...guideLinks(file).map(item => `  ${item}`)
    ]),
    '',
    '## 컴포넌트',
    ...componentGroups.flatMap(group => [
      '',
      `### ${group.text}`,
      '',
      ...group.pages.map(([name, slug]) =>
        `- [${name}](${link(`components/${slug}.md`)}): ${pageDescription(resolve(srcDir, `components/${slug}.md`)) ?? ''} ${references(`components/${slug}.md`)}`.trimEnd()
      )
    ])
  ]

  const full = [
    overview.join('\n'),
    ...[...guides.map(([, file]) => file), ...files].map(
      file => `원문: ${link(file)}\n${references(file)}\n${toPlain(resolve(srcDir, file), meta, link(file))}`
    )
  ]

  writeFileSync(resolve(outDir, 'llms.txt'), `${index.join('\n')}\n`)
  writeFileSync(resolve(outDir, 'llms-full.txt'), `${full.join('\n\n---\n\n')}\n`)
  writeFileSync(resolve(outDir, 'ai/krds-angular.mdc'), cursorRule(srcDir))
}

const cell = (text = '') => text.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ') || '-'

const apiTables = (api: ComponentApi) =>
  [
    ...(api.selector ? [`선택자: ${api.selector}`, ''] : []),
    ...(api.inputs.length
      ? [
          '### Inputs',
          '',
          '| 이름 | 타입 | 기본값 | 설명 |',
          '| --- | --- | --- | --- |',
          ...api.inputs.map(
            p =>
              `| ${p.twoWay ? `[(${p.name})]` : p.name}${p.required ? ' (필수)' : ''} | ${cell(p.type)} | ${cell(p.default)} | ${cell(p.description)} |`
          ),
          ''
        ]
      : []),
    ...(api.outputs.length
      ? [
          '### Outputs',
          '',
          '| 이벤트 | 타입 | 설명 |',
          '| --- | --- | --- |',
          ...api.outputs.map(p => `| ${p.name} | ${cell(p.type)} | ${cell(p.description)} |`),
          ''
        ]
      : []),
    ...(api.methods.length
      ? [
          '### Methods',
          '',
          '| 메서드 | 시그니처 | 설명 |',
          '| --- | --- | --- |',
          ...api.methods.map(p => `| ${p.name} | ${cell(p.signature)} | ${cell(p.description)} |`),
          ''
        ]
      : []),
    api.types ?? ''
  ].join('\n')

/** 문서 마크다운을 AI가 읽을 평문 마크다운으로: 스크립트·예제 띄우기 태그를 빼고, 예제 파일과 API 표를 펼친다 */
const toPlain = (file: string, meta: Record<string, ComponentApi>, url: string) => {
  let inFence = false
  const lines = readFileSync(file, 'utf-8')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    // 문서 맨 앞의 데모 import만 제거한다. 본문·코드 예제 속 <script setup>은 보존한다.
    .replace(/^\s*<script setup(?:\s[^>]*)?>[\s\S]*?<\/script>\s*/, '')
    .split('\n')
    .flatMap(line => {
      if (line.startsWith('```')) inFence = !inFence
      if (inFence) return [line]
      const snippet = line.match(/^<<< (\.{1,2}\/\S+\.ts)$/)
      if (snippet) return ['```ts', readFileSync(resolve(dirname(file), snippet[1]), 'utf-8').trimEnd(), '```']
      const api = line.match(/^<ComponentApi name="(\w+)" \/>$/)
      if (api) {
        if (!meta[api[1]]) throw new Error(`API 누락: ${api[1]} (${file})`)
        return [apiTables(meta[api[1]])]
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
