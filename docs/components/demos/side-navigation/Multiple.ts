import { Component, signal } from '@angular/core'
import { KrdsSideNavigation, type KrdsSideNavItem } from '@krds.ui/angular'

const createItems = (): KrdsSideNavItem[] =>
  [true, false, false].map(expanded => ({
    text: '2Depth-menu',
    expanded,
    subItems: [
      {
        text: '3Depth-menu',
        popupTitle: '3Depth-title',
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
      <nav krdsSideNavigation heading="1Depth-title" aria-label="첫 번째 사이드 메뉴" style="flex: 1" [(items)]="first"></nav>
      <nav krdsSideNavigation heading="1Depth-title" aria-label="두 번째 사이드 메뉴" style="flex: 1" [(items)]="second"></nav>
    </div>
  `
})
export default class SideNavigationMultiple {
  readonly first = signal(createItems())
  readonly second = signal(createItems())
}
