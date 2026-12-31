import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import { KrdsCheckArea, KrdsCheckbox, KrdsControl } from '@krds.ui/angular'

@Component({
  selector: 'demo-checkbox-consent',
  imports: [ReactiveFormsModule, KrdsCheckArea, KrdsCheckbox, KrdsControl],
  template: `
    <fieldset krdsCheckArea column>
      <legend>신청 동의 항목</legend>
      <krds-checkbox> <input krdsControl type="checkbox" [formControl]="terms" />이용 약관 (필수) </krds-checkbox>
      <krds-checkbox> <input krdsControl type="checkbox" [formControl]="sms" />문자 알림 (선택) </krds-checkbox>
      <p role="status">{{ terms.valid ? '다음 단계로 이동할 수 있습니다.' : '이용 약관에 동의해 주세요.' }}</p>
    </fieldset>
  `
})
export default class Consent {
  readonly terms = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  readonly sms = new FormControl(false, { nonNullable: true })
}
