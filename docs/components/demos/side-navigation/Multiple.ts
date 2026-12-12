import { Component, signal } from '@angular/core'
import { KrdsSideNavigation, type KrdsSideNavItem } from '@krds.ui/angular'

const createItems = (): KrdsSideNavItem[] =>
  ['온라인 신청', '방문 예약', '서류 발급'].map((text, index) => ({
    text,
    expanded: index === 0,
    subItems: [
      {
        text: text + ' 안내',
        popupTitle: text + ' 바로가기',
        subItems: [
          { text: '로그인', href: '/guide/login' },
          { text: '신청서', href: '/guide/application' },
          { text: '조회', href: '/guide/data-lookup' }
        ]
      },
      { text: '단계 이동', href: '/guide/multi-step' },
      { text: '질문 모음', href: '/guide/faq' }
    ]
  }))

@Component({
  selector: 'demo-side-navigation-multiple',
  imports: [KrdsSideNavigation],
  template: `
    <div style="display: flex; gap: 2rem">
      <nav krdsSideNavigation heading="민원 서비스 안내" aria-label="첫 번째 사이드 메뉴" style="flex: 1" [(items)]="first"></nav>
      <nav krdsSideNavigation heading="민원 서비스 안내" aria-label="두 번째 사이드 메뉴" style="flex: 1" [(items)]="second"></nav>
    </div>
  `
})
export default class SideNavigationMultiple {
  readonly first = signal(createItems())
  readonly second = signal(createItems())
}
