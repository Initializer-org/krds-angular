import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { KrdsButton, KrdsInput, KrdsCheckbox, KrdsSelect, KrdsControl, KrdsFormGroup, KrdsStep, KrdsStepIndicator } from '@krds.ui/angular'

@Component({
  selector: 'demo-multi-step',
  imports: [FormsModule, KrdsButton, KrdsInput, KrdsCheckbox, KrdsSelect, KrdsControl, KrdsFormGroup, KrdsStep, KrdsStepIndicator],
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
        <krds-form-group label="수령 방법">
          <select krdsSelect [(ngModel)]="delivery">
            <option value="온라인">온라인</option>
            <option value="방문">방문</option>
          </select>
        </krds-form-group>
        <krds-checkbox
          ><input type="checkbox" krdsControl [(ngModel)]="agreed" (change)="error.set('')" />실습 약관 동의 (필수)</krds-checkbox
        >
      }
      <p role="status">
        @if (step() === 0) {
          {{ error() }}
        }
        @if (step() === 1) {
          발급 용도는 {{ purpose().trim() }}이며 수령 방법은 {{ delivery() }}입니다. 이대로 진행할까요?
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
  readonly delivery = signal('온라인')
  readonly agreed = signal(false)
  readonly error = signal('')

  next() {
    if (this.step() === 0 && !this.purpose().trim()) return this.error.set('발급 용도를 입력하세요.')
    if (this.step() === 0 && !this.agreed()) return this.error.set('실습 약관에 동의하세요.')
    if (this.step() === 2) {
      this.purpose.set('')
      this.delivery.set('온라인')
      this.agreed.set(false)
    }
    this.step.update(current => (current === 2 ? 0 : current + 1))
  }
}
