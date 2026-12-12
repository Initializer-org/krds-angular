import { Component, signal } from '@angular/core'
import { KrdsSideNavigation, type KrdsSideNavItem } from '@krds.ui/angular'

const menu = (text: string, expanded: boolean): KrdsSideNavItem => ({
  text,
  expanded,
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
})

@Component({
  selector: 'demo-side-navigation-basic',
  imports: [KrdsSideNavigation],
  template: ` <nav krdsSideNavigation heading="민원 서비스 안내" aria-label="사이드 메뉴" [(items)]="items"></nav> `
})
export default class SideNavigationBasic {
  readonly items = signal([menu('온라인 신청', true), menu('방문 예약', false), menu('서류 발급', false)])
}
