import { Component } from '@angular/core'
import { KrdsBreadcrumb, type KrdsBreadcrumbItem } from '@krds.ui/angular'

@Component({
  selector: 'demo-breadcrumb-basic',
  imports: [KrdsBreadcrumb],
  template: '<nav krdsBreadcrumb [items]="items"></nav>'
})
export default class BreadcrumbBasic {
  readonly items: KrdsBreadcrumbItem[] = [{ text: '홈', href: '/' }, { text: '컴포넌트', href: '/components/' }, { text: '브레드크럼' }]
}
