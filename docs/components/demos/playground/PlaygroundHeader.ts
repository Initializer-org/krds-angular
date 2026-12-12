import { Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, model, signal, viewChild } from '@angular/core'
import {
  KrdsExternalLink,
  KrdsFormGroup,
  KrdsHeader,
  KrdsHeaderBranding,
  KrdsHeaderUtility,
  KrdsInput,
  KrdsLanguageSwitcher,
  KrdsLanguageTop,
  KrdsMainMenu,
  KrdsMasthead,
  KrdsModal,
  KrdsModalFooter,
  KrdsResize,
  type KrdsMainMenuItem
} from '@krds.ui/angular'
import { componentGroups } from '../../../.vitepress/component-groups'
import { introductions } from './Introduction'

export const npmUrl = 'https://www.npmjs.com/package/@krds.ui/angular'
const guide = '/guide/getting-started'
const groups = componentGroups.map(({ text, pages }) => ({
  text,
  items: pages.map(([text, slug]) => ({ text, href: '/components/' + slug }))
}))
const components = { text: '컴포넌트', subItems: groups }
const normalize = (s: string) => s.toLowerCase().replace(/[\s-]/g, '')
const pages = groups.flatMap(group => group.items.map(item => ({ ...item, category: group.text })))

@Component({
  selector: 'pg-header',
  host: { style: 'display: contents' },
  imports: [
    KrdsExternalLink,
    KrdsFormGroup,
    KrdsHeader,
    KrdsHeaderBranding,
    KrdsHeaderUtility,
    KrdsInput,
    KrdsLanguageSwitcher,
    KrdsLanguageTop,
    KrdsMainMenu,
    KrdsMasthead,
    KrdsModal,
    KrdsModalFooter,
    KrdsResize
  ],
  template: `
    <div krdsMasthead role="region" aria-label="예시 누리집 안내">이 누리집은 KRDS Angular 컴포넌트로 만든 예시 누리집입니다.</div>
    <header krdsHeader class="sample">
      <div krdsHeaderUtility>
        <ul class="utility-list">
          <li class="pg-home"><a href="/" class="krds-btn small text">KRDS Angular 문서로 돌아가기</a></li>
          <li>
            <krds-language-switcher [languages]="languages" [(language)]="language" (keydown)="moveLanguage($event)">
              <span class="sr-only">안내 언어 </span>{{ currentLanguage() }}
              <div krdsLanguageTop>
                <p class="current-laguage">
                  <span>플레이그라운드 소개 언어</span><strong>{{ currentLanguage() }}</strong>
                </p>
              </div>
            </krds-language-switcher>
          </li>
          <li><krds-resize /></li>
        </ul>
      </div>
      <div krdsHeaderBranding>
        <h2 class="logo">
          <a class="pg-brand" href="/playground"><img src="/logo.svg" alt="" width="48" height="48" /><span>KRDS Angular</span></a>
        </h2>
        <div class="header-actions">
          <button type="button" class="btn-navi sch" aria-haspopup="dialog" title="컴포넌트 검색" (click)="showSearch()">
            <span>컴포넌트 찾기</span>
          </button>
          <button
            type="button"
            class="btn-navi all"
            aria-controls="mobile-nav"
            [attr.aria-expanded]="menuOpen()"
            (click)="menuOpen.set(true)"
          >
            전체메뉴
          </button>
        </div>
      </div>
      <krds-main-menu [items]="desktop" />
      <krds-main-menu krdsHeaderMobile variant="mobile" [items]="mobile" [(open)]="menuOpen">
        <div krdsMainMenuHeader class="gnb-utils">
          <a krdsExternal [href]="npmUrl" class="krds-btn small text">npm 패키지</a>
        </div>
      </krds-main-menu>
    </header>
    <krds-modal class="pg-search vp-raw" heading="컴포넌트 찾기" [(open)]="searchOpen">
      <krds-form-group label="컴포넌트 이름 또는 분류">
        <input
          krdsInput
          #search
          type="search"
          placeholder="예: 버튼, FileUpload, 탐색"
          [value]="query()"
          (input)="query.set(search.value)"
        />
      </krds-form-group>
      <p role="status">
        {{ results().length ? '검색 결과 ' + results().length + '개' : '검색 결과가 없습니다. 다른 이름이나 분류를 입력해 보세요.' }}
      </p>
      <ul aria-label="컴포넌트 검색 결과">
        @for (item of results(); track item.href) {
          <li>
            <a [href]="item.href"
              >{{ item.text }} <span>{{ item.category }}</span></a
            >
          </li>
        }
      </ul>
      <div krdsModalFooter><a class="krds-btn medium tertiary" href="/components/">전체 컴포넌트 보기</a></div>
    </krds-modal>
  `
})
export default class PlaygroundHeader {
  readonly language = model('ko')
  readonly languages = introductions.map(({ code, name }) => ({ code, name }))
  readonly currentLanguage = computed(() => this.languages.find(item => item.code === this.language())?.name)
  readonly npmUrl = npmUrl
  readonly desktop: KrdsMainMenuItem[] = [
    { text: '시작하기', href: guide },
    components,
    { text: 'npm 패키지', href: npmUrl, external: true }
  ]
  readonly mobile: KrdsMainMenuItem[] = [
    {
      text: '시작하기',
      title: '문서',
      items: [
        { text: '설치와 사용법', href: guide },
        { text: '컴포넌트 목록', href: '/components/' },
        { text: '자주 묻는 질문', href: '/guide/faq' }
      ]
    },
    components
  ]
  readonly menuOpen = signal(false)
  readonly searchOpen = signal(false)
  readonly query = signal('')
  readonly results = computed(() => {
    if (!this.searchOpen()) return []
    const term = normalize(this.query())
    return pages.filter(item => normalize(item.text).includes(term) || normalize(item.category).includes(term))
  })
  private readonly injector = inject(Injector)
  private readonly search = viewChild.required<ElementRef<HTMLInputElement>>('search')

  constructor() {
    const zoom = document.body.style.zoom
    inject(DestroyRef).onDestroy(() => {
      document.body.style.zoom = zoom
    })
  }

  showSearch() {
    this.query.set('')
    this.searchOpen.set(true)
    // 모달이 열려 내부 초점 처리가 끝난 뒤 검색창으로 이동한다.
    afterNextRender({ read: () => this.searchOpen() && this.search().nativeElement.focus() }, { injector: this.injector })
  }

  moveLanguage(event: KeyboardEvent) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    const host = event.currentTarget as HTMLElement
    const trigger = host.querySelector<HTMLButtonElement>('.drop-btn')!
    const open = trigger.getAttribute('aria-expanded') === 'true'
    if (!open) {
      if (event.key === 'Home' || event.key === 'End') return
      trigger.click()
    }
    event.preventDefault()
    const items = Array.from(host.querySelectorAll<HTMLElement>('.item-link'))
    const index = items.indexOf(event.target as HTMLElement)
    let next = this.languages.findIndex(item => item.code === this.language())
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else if (index >= 0) next = (index + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
    if (open) items[next]?.focus()
    else afterNextRender({ read: () => items[next]?.focus() }, { injector: this.injector })
  }
}
