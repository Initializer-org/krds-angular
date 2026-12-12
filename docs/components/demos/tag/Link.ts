import { Component } from '@angular/core'
import { KrdsExternalLink, KrdsTag, KrdsTagGroup } from '@krds.ui/angular'

@Component({
  selector: 'demo-tag-link',
  imports: [KrdsTag, KrdsTagGroup, KrdsExternalLink],
  template: `
    <div style="display: flex; flex-direction: column; gap: 1rem">
      @for (size of sizes; track size) {
        <div krdsTagGroup [size]="size">
          <a krdsTag href="/components/">컴포넌트</a>
          <a krdsTag krdsExternal href="https://www.krds.go.kr/">KRDS</a>
          <a krdsTag href="/guide/data-lookup">조회 예제</a>
        </div>
      }
    </div>
  `
})
export default class TagLink {
  readonly sizes = ['large', 'medium', 'small'] as const
}
