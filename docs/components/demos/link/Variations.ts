import { Component } from '@angular/core'
import { KrdsLink } from '@krds.ui/angular'

@Component({
  selector: 'demo-link-variations',
  imports: [KrdsLink],
  template: `
    <div style="display: flex; flex-direction: column; gap: 20px">
      <a krdsLink href="/guide/getting-started" size="medium" pure>
        <span class="underline">설치 방법</span>
      </a>
      <a krdsLink href="/guide/application" size="large" basic target="_blank" title="새 창 열림">
        <span class="underline">민원 신청서 예제</span> <i class="svg-icon ico-go" aria-hidden="true"></i>
      </a>
      <a krdsLink href="/guide/faq" size="large" basic>
        <span class="underline hidden-underline">자주 묻는 질문</span>
      </a>
      <a krdsLink href="/guide/ai" size="large" basic>
        <span>AI로 개발하기</span>
      </a>
    </div>
  `
})
export default class LinkVariations {}
