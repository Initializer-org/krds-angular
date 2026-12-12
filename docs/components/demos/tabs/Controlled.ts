import { Component, signal } from '@angular/core'
import { KrdsTabPanel, KrdsTabs, type KrdsTabItem } from '@krds.ui/angular'

@Component({
  selector: 'demo-tabs-controlled',
  imports: [KrdsTabs, KrdsTabPanel],
  template: `
    <div style="display: flex; flex-direction: column; gap: 2rem">
      <p>현재 탭: {{ selected() }}</p>
      <krds-tabs [tabs]="tabs" [(selected)]="selected">
        <ng-template krdsTabPanel="tab1">본인 인증을 마친 뒤 신청서를 작성합니다.</ng-template>
        <ng-template krdsTabPanel="tab2">신분증과 제출할 증빙 서류를 준비합니다.</ng-template>
        <ng-template krdsTabPanel="tab3">신청 내역에서 처리 상태와 접수번호를 확인합니다.</ng-template>
      </krds-tabs>
    </div>
  `
})
export default class TabsControlled {
  readonly tabs: KrdsTabItem[] = [
    { id: 'tab1', label: '신청 방법' },
    { id: 'tab2', label: '준비 서류' },
    { id: 'tab3', label: '처리 결과' }
  ]
  readonly selected = signal('tab2')
}
