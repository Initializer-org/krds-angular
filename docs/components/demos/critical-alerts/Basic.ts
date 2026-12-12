import { Component } from '@angular/core'
import { KrdsCriticalAlerts } from '@krds.ui/angular'

@Component({
  selector: 'demo-critical-alerts-basic',
  imports: [KrdsCriticalAlerts],
  template: ` <krds-critical-alerts type="danger" message="긴급 공지 내용 표시" linkHref="/guide/faq" linkText="자주 묻는 질문" /> `
})
export default class CriticalAlertsBasic {}
