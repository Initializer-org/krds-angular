import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core'
import {
  KrdsBadge,
  KrdsBreadcrumb,
  KrdsButton,
  KrdsDisclosure,
  KrdsFooter,
  KrdsFooterBottom,
  KrdsFooterContent,
  KrdsIdentifier,
  KrdsInPageNavigation,
  KrdsLayout,
  KrdsPagination,
  KrdsSideNavigation,
  KrdsSkipLink,
  KrdsStructuredItem,
  KrdsStructuredList,
  KrdsTable,
  KrdsTableCell,
  KrdsTabs,
  KrdsTabPanel,
  KrdsTextList,
  type KrdsTableColumn
} from '@krds.ui/angular'
import ApplicationForm from './ApplicationForm'
import Assistance from './Assistance'
import Feedback from './Feedback'
import Introduction from './Introduction'
import PlaygroundHeader, { npmUrl } from './PlaygroundHeader'

const sections = [
  { id: 'pg-form', title: '입력·선택' },
  { id: 'pg-feedback', title: '피드백' },
  { id: 'pg-help', title: '도움' },
  { id: 'pg-content', title: '레이아웃 및 표현' },
  { id: 'pg-navigation', title: '탐색·액션' }
]
interface RecordRow {
  title: string
  date: string
  status: string
}

@Component({
  selector: 'demo-playground',
  imports: [
    ApplicationForm,
    Assistance,
    Feedback,
    Introduction,
    PlaygroundHeader,
    KrdsBadge,
    KrdsBreadcrumb,
    KrdsButton,
    KrdsDisclosure,
    KrdsFooter,
    KrdsFooterBottom,
    KrdsFooterContent,
    KrdsIdentifier,
    KrdsInPageNavigation,
    KrdsLayout,
    KrdsPagination,
    KrdsSideNavigation,
    KrdsSkipLink,
    KrdsStructuredItem,
    KrdsStructuredList,
    KrdsTable,
    KrdsTableCell,
    KrdsTabs,
    KrdsTabPanel,
    KrdsTextList
  ],
  template: `
    <div krdsLayout class="krds-playground vp-raw" [scrollDetection]="false">
      <div krdsSkipLink><a href="#container">본문 바로가기</a></div>
      <pg-header [(language)]="language" />
      <main id="container" tabindex="-1">
        <div class="inner in-between">
          <nav krdsSideNavigation heading="플레이그라운드" aria-label="플레이그라운드 구성" [items]="links"></nav>
          <div class="contents">
            <nav krdsBreadcrumb [items]="[{ text: '홈', href: '/' }, { text: '플레이그라운드' }]"></nav>
            <pg-introduction [language]="language()" />
            <krds-in-page-navigation [items]="links" />
            <section id="pg-form" class="pg-part" aria-labelledby="pg-form-title">
              <h2 id="pg-form-title">입력·선택</h2>
              <pg-application-form />
            </section>
            <section id="pg-feedback" class="pg-part" aria-labelledby="pg-feedback-title">
              <h2 id="pg-feedback-title">피드백</h2>
              <pg-feedback [count]="records.length" />
            </section>
            <section id="pg-help" class="pg-part" aria-labelledby="pg-help-title">
              <h2 id="pg-help-title">도움</h2>
              <pg-assistance />
            </section>
            <section id="pg-content" class="pg-part" aria-labelledby="pg-content-title">
              <h2 id="pg-content-title">레이아웃 및 표현</h2>
              <krds-tabs [tabs]="tabs">
                <ng-template krdsTabPanel="overview">
                  <ul krdsStructuredList [full]="false" class="pg-services">
                    @for (item of examples; track item.href) {
                      <li krdsStructuredItem>
                        <div class="card-body">
                          <a class="c-text" [href]="item.href">
                            <p class="c-tit">
                              <span class="span">{{ item.title }}</span>
                            </p>
                            <p class="c-txt">{{ item.description }}</p>
                          </a>
                        </div>
                      </li>
                    }
                  </ul>
                </ng-template>
                <ng-template krdsTabPanel="process">
                  <ol krdsTextList variant="ordered">
                    <li><span class="num">1. </span>신청 내용을 입력합니다.</li>
                    <li><span class="num">2. </span>입력 오류를 확인하고 수정합니다.</li>
                    <li><span class="num">3. </span>확인 모달에서 예시 신청 결과를 확인합니다.</li>
                  </ol>
                </ng-template>
              </krds-tabs>
              <krds-disclosure label="체험을 마친 뒤에는" class="pg-section">
                <ul krdsTextList>
                  <li>신청서의 초기화 버튼을 누르면 입력값과 첨부 목록이 지워집니다.</li>
                  <li>컴포넌트 찾기에서 사용한 요소의 이름을 검색해 코드 예제를 확인하세요.</li>
                </ul>
              </krds-disclosure>
            </section>
            <section id="pg-navigation" class="pg-part" aria-labelledby="pg-navigation-title">
              <h2 id="pg-navigation-title">탐색·액션</h2>
              <p class="pg-hint">페이지를 바꾸면 아래 표의 예시 민원 내역도 바뀝니다.</p>
              <div class="pg-table">
                <krds-table caption="예시 민원 처리 현황" tableClass="col data" [columns]="columns" [rows]="rows()">
                  <ng-template krdsCell="status" [krdsCellOf]="records" let-row>
                    <span
                      krdsBadge
                      size="medium"
                      type="bg-light"
                      [color]="row.status === '완료' ? 'success' : row.status === '접수' ? 'gray' : 'information'"
                      >{{ row.status }}</span
                    >
                  </ng-template>
                </krds-table>
              </div>
              <nav krdsPagination [max]="pageCount" [(page)]="page"></nav>
              <p role="status" class="pg-hint">현재 페이지: {{ page() }} / {{ pageCount }}</p>
              <div class="pg-row">
                <a class="krds-btn medium text" href="https://github.com/Initializer-org/krds-angular/issues"
                  >문의 및 건의 <i class="svg-icon ico-angle right" aria-hidden="true"></i
                ></a>
                <button krdsButton type="button" class="pg-top" variant="tertiary" size="medium" (click)="backToContent()">
                  <i class="svg-icon ico-go-top" aria-hidden="true"></i><span>본문 처음으로</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
      <footer krdsFooter>
        <div krdsFooterContent>
          <div class="f-info">
            <p class="pg-footer-logo"><img src="/logo.svg" alt="" />KRDS Angular</p>
            <p>Initializer Team · &#64;krds.ui/angular · MIT 라이선스</p>
          </div>
          <div class="f-link">
            <div class="link-go">
              <a
                href="https://github.com/Initializer-org/krds-angular"
                class="krds-btn medium text"
                target="_blank"
                rel="noopener"
                title="새 창 열림"
              >
                GitHub <i class="svg-icon ico-angle right" aria-hidden="true"></i>
              </a>
              <a [href]="npmUrl" class="krds-btn medium text" target="_blank" rel="noopener" title="새 창 열림">
                npm 패키지 <i class="svg-icon ico-angle right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
        <div krdsFooterBottom>
          <div class="f-btm-text">
            <div class="f-menu">
              <a href="/">KRDS Angular 문서</a>
              <a href="/guide/getting-started">시작하기</a>
              <a href="https://github.com/Initializer-org/krds-angular/blob/main/projects/krds-angular/CHANGELOG.md">변경 기록</a>
              <a href="https://github.com/Initializer-org/krds-angular/blob/main/LICENSE">라이선스</a>
              <a href="https://www.krds.go.kr/html/site/index.html">KRDS 공식 누리집</a>
            </div>
            <p class="f-copy">© 2026 Initializer Team.</p>
          </div>
          <div krdsIdentifier>이 누리집은 KRDS Angular 예시 누리집입니다.</div>
        </div>
      </footer>
    </div>
  `
})
export default class Playground {
  readonly npmUrl = npmUrl
  readonly language = signal('ko')
  readonly links = sections.map(({ id, title }) => ({ text: title, href: '#' + id }))
  readonly page = signal(1)
  readonly examples = [
    { title: '증명서 발급', description: '증명서 종류를 선택하고 서류를 첨부하는 과정을 연습합니다.', href: '#pg-form' },
    { title: '신청 내역 조회', description: '페이지별로 예시 신청일과 처리 상태를 확인합니다.', href: '#pg-navigation' }
  ]
  readonly tabs = [
    { id: 'overview', label: '서비스 개요' },
    { id: 'process', label: '이용 절차' }
  ]

  readonly columns: KrdsTableColumn<RecordRow>[] = [
    { name: 'title', label: '민원명', field: 'title' },
    { name: 'date', label: '신청일', field: 'date' },
    { name: 'status', label: '상태', field: 'status' }
  ]
  readonly records: RecordRow[] = [
    { title: '주민등록표 등본 발급', date: '2026.10.02', status: '완료' },
    { title: '전입신고', date: '2026.10.05', status: '처리 중' },
    { title: '여권 재발급', date: '2026.10.07', status: '접수' },
    { title: '건축물대장 열람', date: '2026.10.09', status: '완료' },
    { title: '지방세 납세증명', date: '2026.10.11', status: '처리 중' },
    { title: '가족관계증명서 발급', date: '2026.10.13', status: '접수' }
  ]

  readonly pageSize = 2
  readonly pageCount = Math.ceil(this.records.length / this.pageSize)
  readonly rows = computed(() => this.records.slice((this.page() - 1) * this.pageSize, this.page() * this.pageSize))

  constructor() {
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
    const destroy = inject(DestroyRef)
    afterNextRender(() => {
      const header = root.querySelector<HTMLElement>('#krds-header')!
      const masthead = root.querySelector<HTMLElement>('#krds-masthead')!
      const wrap = root.querySelector<HTMLElement>('.krds-playground')!
      const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.krds-side-navigation a'))
      const targets = this.links.map(link => root.querySelector(link.href)!)
      let current = -1
      const update = () => {
        const threshold = Math.max(header.getBoundingClientRect().height + 40, window.innerHeight * 0.25)
        const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
        const index = bottom
          ? targets.length - 1
          : Math.max(0, targets.filter(el => el.getBoundingClientRect().top <= threshold).length - 1)
        if (index === current) return
        // 기본 사이드 메뉴의 expanded는 하위 메뉴를 여는 값이므로 현재 섹션은 링크에 표시한다.
        links[current]?.removeAttribute('aria-current')
        links[current]?.classList.remove('selected')
        links[index].setAttribute('aria-current', 'location')
        links[index].classList.add('selected')
        current = index
      }
      const measure = () => {
        const zoom = Number(getComputedStyle(document.body).zoom) || 1
        wrap.style.setProperty('--pg-header', header.offsetHeight + 'px')
        wrap.style.setProperty('--pg-banner', masthead.offsetHeight + 'px')
        wrap.style.setProperty('--pg-height', window.innerHeight / zoom + 'px')
        update()
      }
      const observer = new ResizeObserver(measure)
      observer.observe(header)
      observer.observe(wrap)
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', measure)
      destroy.onDestroy(() => {
        observer.disconnect()
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', measure)
      })
    })
  }

  backToContent() {
    document.getElementById('container')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
