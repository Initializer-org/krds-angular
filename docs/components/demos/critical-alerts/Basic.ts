import { Component } from '@angular/core'
import { KrdsCriticalAlerts } from '@krds.ui/angular'

@Component({
  selector: 'demo-critical-alerts-basic',
  imports: [KrdsCriticalAlerts],
  template: `
    <krds-critical-alerts
      type="danger"
      message="시스템 점검 중에는 신청서를 제출할 수 없습니다."
      linkHref="/guide/faq"
      linkText="자주 묻는 질문"
    />
  `
})
export default class CriticalAlertsBasic {}
