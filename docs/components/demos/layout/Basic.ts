import { Component, signal } from '@angular/core'
import {
  KrdsBreadcrumb,
  KrdsButton,
  KrdsDropdown,
  KrdsFooter,
  KrdsFooterBottom,
  KrdsFooterContent,
  KrdsFooterLogo,
  KrdsFooterTop,
  KrdsHeader,
  KrdsHeaderBranding,
  KrdsHeaderUtility,
  KrdsIdentifier,
  KrdsLayout,
  KrdsMainMenu,
  KrdsMasthead,
  KrdsSideNavigation,
  KrdsSkipLink,
  type KrdsMainMenuItem,
  type KrdsSideNavItem
} from '@krds.ui/angular'

const sideItem = (text: string, depth4: number): KrdsSideNavItem => ({
  text,
  subItems: [
    {
      text: text + ' 안내',
      popupTitle: text + ' 바로가기',
      subItems: [
        { text: '로그인', href: '/guide/login' },
        { text: '단계 이동', href: '/guide/multi-step' },
        { text: '설치', href: '/guide/getting-started' },
        { text: '질문 모음', href: '/guide/faq' },
        { text: 'AI 문서', href: '/guide/ai' }
      ].slice(0, depth4)
    },
    { text: '신청서', href: '/guide/application' },
    { text: '조회', href: '/guide/data-lookup' }
  ]
})

@Component({
  selector: 'demo-layout-basic',
  imports: [
    KrdsBreadcrumb,
    KrdsButton,
    KrdsDropdown,
    KrdsFooter,
    KrdsFooterBottom,
    KrdsFooterContent,
    KrdsFooterLogo,
    KrdsFooterTop,
    KrdsHeader,
    KrdsHeaderBranding,
    KrdsHeaderUtility,
    KrdsIdentifier,
    KrdsLayout,
    KrdsMainMenu,
    KrdsMasthead,
    KrdsSideNavigation,
    KrdsSkipLink
  ],
  template: `
    <div krdsLayout>
      <div krdsSkipLink><a href="#container">본문 바로가기</a></div>
      <div krdsMasthead>이 누리집은 대한민국 공식 전자정부 누리집입니다.</div>
      <header krdsHeader>
        <div krdsHeaderUtility>
          <ul class="utility-list">
            <li>
              <a href="https://www.krds.go.kr/" class="krds-btn small text" target="_blank" title="새 창 열기">
                KRDS <i class="svg-icon ico-go" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <div krdsDropdown>
                <button type="button" class="krds-btn small text drop-btn">
                  이용 안내 <i class="svg-icon ico-toggle" aria-hidden="true"></i>
                </button>
                <div class="drop-menu">
                  <div class="drop-in">
                    <ul class="drop-list">
                      <li><a href="/guide/ai" class="item-link">AI 문서</a></li>
                      <li><a href="/components/input" class="item-link">입력 필드</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div krdsHeaderBranding>
          <h2 class="logo">
            <a href="/"><span class="sr-only">KRDS - Korea Design System</span></a>
          </h2>
          <div class="header-actions">
            <button type="button" class="btn-navi sch" title="통합검색 레이어">통합검색</button>
            <a href="/guide/login" class="btn-navi login">로그인</a>
            <button type="button" class="btn-navi join">회원가입</button>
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
        <krds-main-menu [items]="menu" />
        <krds-main-menu krdsHeaderMobile variant="mobile" [items]="menu" [(open)]="menuOpen" />
      </header>
      <main id="container">
        <div class="inner in-between">
          <nav krdsSideNavigation heading="민원 서비스 안내" [(items)]="sideMenu"></nav>
          <div class="contents">
            <nav krdsBreadcrumb [items]="[{ text: '홈' }, { text: '컴포넌트' }]"></nav>
            <div class="page-title-wrap">
              <h1 class="h-tit">page title</h1>
            </div>
          </div>
        </div>
      </main>
      <footer krdsFooter>
        <div krdsFooterTop>
          @for (site of [1, 2, 3, 4]; track site) {
            <button type="button" class="link" title="관련 사이트 레이어">related_site</button>
          }
        </div>
        <div krdsFooterLogo><span class="sr-only">KRDS - Korea Design System</span></div>
        <div krdsFooterContent>
          <div class="f-info">
            <p class="info-addr">(26464) 강원특별자치도 원주시 건강로 32(반곡동) 국민건강보험공단</p>
            <ul class="info-cs">
              <li><strong class="strong">대표전화 1577-1000</strong><span class="span">(유료, 평일 09시~18시)</span></li>
              <li><strong class="strong">해외이용 82-33-811-2001</strong><span class="span">(유료, 평일 09시~18시)</span></li>
            </ul>
          </div>
          <div class="f-link">
            <div class="link-go">
              <button krdsButton text size="medium">찾아오시는 길 <i class="svg-icon ico-angle right" aria-hidden="true"></i></button>
              <button krdsButton text size="medium">이용안내 <i class="svg-icon ico-angle right" aria-hidden="true"></i></button>
              <button krdsButton text size="medium">직원검색 <i class="svg-icon ico-angle right" aria-hidden="true"></i></button>
            </div>
            <div class="link-sns">
              @for (item of sns; track item.icon) {
                <a [href]="item.href" class="krds-btn xlarge icon border" target="_blank" title="새 창 열기">
                  <span class="sr-only">{{ item.name }}</span>
                  <i class="svg-icon" [class]="item.icon" aria-hidden="true"></i>
                </a>
              }
            </div>
          </div>
        </div>
        <div krdsFooterBottom>
          <div class="f-btm-text">
            <div class="f-menu">
              <a href="/guide/getting-started" class="point">시작하기</a>
              <a href="/guide/faq">자주 묻는 질문</a>
              <a href="/guide/ai">AI 개발 지침</a>
            </div>
            <p class="f-copy">© 2023 National Health Insurance Service. All rights reserved.</p>
          </div>
          <div krdsIdentifier>이 누리집은 보건복지부 누리집입니다.</div>
        </div>
      </footer>
    </div>
  `
})
export default class LayoutBasic {
  readonly menu: KrdsMainMenuItem[] = [
    { text: '민원 서비스', subItems: [{ text: '신청 절차', items: [{ text: '단계 이동', href: '/guide/multi-step' }] }] },
    { text: '도움말', subItems: [{ text: '이용 안내', items: [{ text: '질문 모음', href: '/guide/faq' }] }] },
    { text: '설치', href: '/guide/getting-started' }
  ]
  readonly menuOpen = signal(false)
  readonly sideMenu = signal([sideItem('민원 신청', 5), sideItem('신청 내역', 3), sideItem('이용 안내', 3)])
  readonly sns = [
    { name: '인스타그램', icon: 'ico-instagram', href: 'https://www.instagram.com/' },
    { name: '유튜브', icon: 'ico-youtube', href: 'https://www.youtube.com/' },
    { name: 'X', icon: 'ico-sns-x', href: 'https://x.com/' },
    { name: '페이스북', icon: 'ico-facebook', href: 'https://www.facebook.com/' },
    { name: '블로그', icon: 'ico-blog', href: 'https://blog.naver.com/' }
  ]
}
