import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { KrdsButton, KrdsFormGroup, KrdsInput } from '@krds.ui/angular'

@Component({
  selector: 'demo-login',
  imports: [FormsModule, KrdsButton, KrdsFormGroup, KrdsInput],
  template: `
    <form class="fieldset" (ngSubmit)="login()" (input)="message.set('')">
      <krds-form-group label="실습용 아이디">
        <input krdsInput name="demoId" autocomplete="off" [(ngModel)]="id" [disabled]="pending()" />
      </krds-form-group>
      <button krdsButton type="submit" [disabled]="pending()">로그인 실습</button>
      <p role="status">{{ message() }}</p>
    </form>
  `
})
export default class Login {
  readonly id = signal('')
  readonly pending = signal(false)
  readonly message = signal('')

  async login() {
    if (this.pending()) return
    if (!this.id().trim()) return this.message.set('실습용 아이디를 입력하세요.')
    this.pending.set(true)
    this.message.set('계정 확인 중')
    try {
      // 화면 상태를 실습하기 위한 모의 응답입니다.
      await new Promise(resolve => setTimeout(resolve, 500))
      this.message.set(this.id().trim() === 'demo' ? '로그인 실습 완료' : '실습용 아이디 demo를 입력하세요.')
    } finally {
      this.pending.set(false)
    }
  }
}
