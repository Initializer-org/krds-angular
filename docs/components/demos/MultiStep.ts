import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { KrdsButton, KrdsInput, KrdsFormGroup, KrdsStep, KrdsStepIndicator } from '@krds.ui/angular'

@Component({
  selector: 'demo-multi-step',
  imports: [FormsModule, KrdsButton, KrdsInput, KrdsFormGroup, KrdsStep, KrdsStepIndicator],
  template: `
    <div class="fieldset">
      <ol krdsStepIndicator [current]="step()">
        <li krdsStep step="1단계">입력</li>
        <li krdsStep step="2단계">확인</li>
        <li krdsStep step="3단계">완료</li>
      </ol>
      @if (step() === 0) {
        <krds-form-group label="발급 용도">
          <input krdsInput [(ngModel)]="purpose" (input)="error.set('')" />
        </krds-form-group>
      }
      <p role="status">
        @if (step() === 0) {
          {{ error() }}
        }
        @if (step() === 1) {
          발급 용도는 {{ purpose().trim() }}입니다. 이대로 진행할까요?
        }
        @if (step() === 2) {
          신청 실습이 끝났습니다.
        }
      </p>
      <div>
        @if (step() === 1) {
          <button krdsButton type="button" variant="secondary" (click)="step.set(0)">이전</button>
        }
        <button krdsButton type="button" (click)="next()">{{ ['다음', '신청 확인', '다시 시작'][step()] }}</button>
      </div>
    </div>
  `
})
export default class MultiStep {
  readonly step = signal(0)
  readonly purpose = signal('')
  readonly error = signal('')

  next() {
    if (this.step() === 0 && !this.purpose().trim()) return this.error.set('발급 용도를 입력하세요.')
    if (this.step() === 2) this.purpose.set('')
    this.step.update(current => (current === 2 ? 0 : current + 1))
  }
}
