import { Component } from '@angular/core'
import { KrdsTabPanel, KrdsTabs, type KrdsTabItem } from '@krds.ui/angular'

@Component({
  selector: 'demo-tabs-full',
  imports: [KrdsTabs, KrdsTabPanel],
  template: `
    <div style="display: flex; flex-direction: column; gap: 4rem">
      <krds-tabs [tabs]="tabs" full>
        <ng-template krdsTabPanel="tab1">본인 인증을 마친 뒤 신청서를 작성합니다.</ng-template>
        <ng-template krdsTabPanel="tab2">신분증과 제출할 증빙 서류를 준비합니다.</ng-template>
      </krds-tabs>
      <krds-tabs [tabs]="tabs" variant="fill" full>
        <ng-template krdsTabPanel="tab1">본인 인증을 마친 뒤 신청서를 작성합니다.</ng-template>
        <ng-template krdsTabPanel="tab2">신분증과 제출할 증빙 서류를 준비합니다.</ng-template>
      </krds-tabs>
    </div>
  `
})
export default class TabsFull {
  readonly tabs: KrdsTabItem[] = [
    { id: 'tab1', label: '신청 방법' },
    { id: 'tab2', label: '준비 서류' }
  ]
}
