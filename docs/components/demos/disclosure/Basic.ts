import { Component, signal } from '@angular/core'
import { KrdsDisclosure } from '@krds.ui/angular'

@Component({
  selector: 'demo-disclosure-basic',
  imports: [KrdsDisclosure],
  template: `
    <krds-disclosure label="신청 방법 자세히 보기" [(expanded)]="expanded">
      <p>신청인 이름을 입력하고 본인확인 수단을 선택한 뒤 내용을 확인하세요.</p>
      <a href="/guide/application">신청서 예제</a>
    </krds-disclosure>
  `
})
export default class DisclosureBasic {
  readonly expanded = signal(false)
}
