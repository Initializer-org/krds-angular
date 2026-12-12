import { Component } from '@angular/core'
import { KrdsCriticalAlerts } from '@krds.ui/angular'

@Component({
  selector: 'demo-critical-alerts-types',
  imports: [KrdsCriticalAlerts],
  template: `
    <div style="display: flex; flex-direction: column; gap: 1rem">
      <krds-critical-alerts
        type="danger"
        message="시스템 점검 중에는 신청서를 제출할 수 없습니다."
        linkHref="/guide/faq"
        linkText="자주 묻는 질문"
      />
      <krds-critical-alerts
        type="ok"
        message="점검이 끝나 모든 서비스를 이용할 수 있습니다."
        linkHref="/guide/faq"
        linkText="자주 묻는 질문"
      />
      <krds-critical-alerts type="info" message="접수 결과는 신청 내역에서 확인하세요." />
    </div>
  `
})
export default class CriticalAlertsTypes {}
