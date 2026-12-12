import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { KrdsButton, KrdsControl, KrdsFormGroup, KrdsInput, KrdsRadio } from '@krds.ui/angular'

@Component({
  selector: 'demo-application',
  imports: [FormsModule, KrdsButton, KrdsControl, KrdsFormGroup, KrdsInput, KrdsRadio],
  template: `
    <form class="fieldset" (ngSubmit)="check()" (input)="review.set('')">
      <krds-form-group label="신청인 이름">
        <input krdsInput name="applicant" [(ngModel)]="name" />
      </krds-form-group>
      <fieldset>
        <legend>본인확인 수단</legend>
        <krds-radio> <input type="radio" krdsControl name="method" value="휴대폰 인증" [(ngModel)]="method" />휴대폰 인증 </krds-radio>
        <krds-radio> <input type="radio" krdsControl name="method" value="간편인증" [(ngModel)]="method" />간편인증 </krds-radio>
      </fieldset>
      <button krdsButton type="submit">입력 내용 확인</button>
      <p role="status">{{ review() }}</p>
    </form>
  `
})
export default class Application {
  readonly name = signal('')
  readonly method = signal('')
  readonly review = signal('')

  check() {
    if (!this.name().trim()) this.review.set('신청인 이름을 입력하세요.')
    else if (!this.method()) this.review.set('본인확인 수단을 선택하세요.')
    else this.review.set(`${this.name().trim()} 님이 선택한 수단은 ${this.method()}입니다.`)
  }
}
