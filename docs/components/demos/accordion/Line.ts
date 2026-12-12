import { Component } from '@angular/core'
import { KrdsAccordion, KrdsAccordionItem } from '@krds.ui/angular'

@Component({
  selector: 'demo-accordion-line',
  imports: [KrdsAccordion, KrdsAccordionItem],
  template: `
    <div krdsAccordion typeLine headingLevel="3">
      <krds-accordion-item>
        <span krdsAccordionLabel>신청서를 임시 저장할 수 있나요?</span>
        작성 화면에서 임시 저장을 누르면 나중에 이어서 쓸 수 있습니다.
      </krds-accordion-item>
      <krds-accordion-item>
        <span krdsAccordionLabel>저장한 신청서는 어디에 있나요?</span>
        내 신청 내역에서 작성 중인 신청서를 선택하세요.
      </krds-accordion-item>
    </div>
  `
})
export default class AccordionLine {}
