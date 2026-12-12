import { Component, signal } from '@angular/core'
import { KrdsAccordion, KrdsAccordionItem } from '@krds.ui/angular'

@Component({
  selector: 'demo-accordion-basic',
  imports: [KrdsAccordion, KrdsAccordionItem],
  template: `
    <div krdsAccordion headingLevel="3" [(open)]="open">
      <krds-accordion-item value="basic-1" label="신청서는 어디에서 작성하나요?"
        >로그인한 뒤 민원 신청 메뉴에서 신청서 작성을 선택하세요.</krds-accordion-item
      >
      <krds-accordion-item value="basic-2" label="접수 내역은 어떻게 확인하나요?"
        >신청 내역에서 접수번호나 민원명으로 검색하세요.</krds-accordion-item
      >
    </div>
  `
})
export default class AccordionBasic {
  readonly open = signal<string | null>(null)
}
