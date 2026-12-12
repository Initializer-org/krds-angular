import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  KrdsButton,
  KrdsCheckbox,
  KrdsControl,
  KrdsDateInput,
  KrdsFileUpload,
  KrdsFormGroup,
  KrdsInput,
  KrdsModal,
  KrdsModalFooter,
  KrdsRadio,
  KrdsCheckArea,
  KrdsSelect,
  KrdsTextarea,
  KrdsToggleSwitch,
  type KrdsFileInfo
} from '@krds.ui/angular'

const initial = () => ({ name: '', phone: '', type: '', date: '', content: '', receive: 'online', agree: false, notify: true })
@Component({
  selector: 'pg-application-form',
  imports: [
    FormsModule,
    KrdsButton,
    KrdsCheckbox,
    KrdsControl,
    KrdsDateInput,
    KrdsFileUpload,
    KrdsFormGroup,
    KrdsInput,
    KrdsModal,
    KrdsModalFooter,
    KrdsRadio,
    KrdsCheckArea,
    KrdsSelect,
    KrdsTextarea,
    KrdsToggleSwitch
  ],
  template: `
    <div class="pg-section">
      <h3>민원 신청서</h3>
      <p class="pg-hint">가상의 이름과 예시 파일로 연습하세요. 필수 항목을 비우면 첫 번째 오류로 이동합니다.</p>
      <form class="pg-stack" novalidate (ngSubmit)="submit()">
        <krds-form-group label="이름 (필수)" [hint]="nameError" [state]="nameError ? 'error' : 'default'">
          <input krdsInput id="pg-name" name="name" required placeholder="홍길동" [(ngModel)]="form.name" />
        </krds-form-group>
        <krds-form-group label="연락처 (선택)">
          <input type="tel" krdsInput name="phone" placeholder="010-0000-0000" autocomplete="off" [(ngModel)]="form.phone" />
        </krds-form-group>
        <krds-form-group label="신청 유형 (필수)" [hint]="typeError" [state]="typeError ? 'error' : 'default'">
          <select krdsSelect id="pg-type" name="type" required [(ngModel)]="form.type">
            <option value="">선택</option>
            <option value="certificate">증명서 발급</option>
            <option value="report">신고</option>
            <option value="proposal">제안·건의</option>
          </select>
        </krds-form-group>
        <krds-form-group label="희망 처리일">
          @for (key of [calendarKey()]; track key) {
            <krds-date-input
              ><input krdsInput id="pg-date" size="medium" name="date" placeholder="YYYY.MM.DD" [(ngModel)]="form.date"
            /></krds-date-input>
          }
        </krds-form-group>
        <krds-form-group label="신청 내용"
          ><krds-textarea [count]="form.content.length" [max]="500">
            <textarea
              krdsInput
              name="content"
              placeholder="예시 내용을 입력하세요"
              maxlength="500"
              [(ngModel)]="form.content"
            ></textarea></krds-textarea
        ></krds-form-group>
        <fieldset>
          <legend class="pg-legend">수령 방법</legend>
          <div krdsCheckArea>
            <krds-radio><input krdsControl type="radio" name="receive" value="online" [(ngModel)]="form.receive" />온라인</krds-radio>
            <krds-radio><input krdsControl type="radio" name="receive" value="post" [(ngModel)]="form.receive" />우편</krds-radio>
            <krds-radio><input krdsControl type="radio" name="receive" value="visit" [(ngModel)]="form.receive" />방문</krds-radio>
          </div>
        </fieldset>
        <div>
          <krds-file-upload
            id="pg-files"
            tabindex="-1"
            role="group"
            aria-label="증빙 서류"
            heading="증빙 서류 (선택)"
            description="PDF, JPG, PNG 파일을 최대 3개까지 첨부할 수 있습니다. 파일당 10MB 이하이며 서버에 전송되지 않습니다."
            accept=".pdf,.jpg,.jpeg,.png"
            [maxFiles]="3"
            [maxFileSize]="sizeLimit"
            [(files)]="files"
            [attr.aria-describedby]="invalidFile() ? 'pg-file-error' : null"
          />
          @if (invalidFile()) {
            <p id="pg-file-error" class="pg-error" role="alert">형식이나 용량이 맞지 않는 파일을 삭제해 주세요.</p>
          }
          @if (validCount() === 3) {
            <p role="status">파일을 추가하려면 먼저 첨부한 파일을 삭제하세요.</p>
          }
        </div>
        <krds-toggle-switch
          ><input krdsControl type="checkbox" name="notify" [(ngModel)]="form.notify" />처리 결과 알림 받기</krds-toggle-switch
        >
        <div class="form-group">
          <krds-checkbox
            ><input
              krdsControl
              id="pg-agree"
              type="checkbox"
              name="agree"
              required
              [(ngModel)]="form.agree"
              [attr.aria-invalid]="!!agreeError"
              [attr.aria-describedby]="agreeError ? 'pg-agree-error' : null"
            />개인정보 수집·이용 동의 (필수)</krds-checkbox
          >
          @if (agreeError) {
            <p id="pg-agree-error" class="form-hint-invalid">{{ agreeError }}</p>
          }
        </div>
        <div class="pg-row">
          <button krdsButton type="button" variant="tertiary" (click)="reset()">초기화</button
          ><button krdsButton type="submit">예시 신청하기</button>
        </div>
      </form>
      <krds-modal heading="예시 신청 완료" [(open)]="open"
        ><p>
          {{ form.name }}님의 입력을 확인했습니다. 첨부 파일은 {{ files().length }}개입니다. 실제 신청이나 정보 전송은 이루어지지
          않았습니다.
        </p>
        <div krdsModalFooter><button krdsButton type="button" size="medium" (click)="open.set(false)">닫기</button></div></krds-modal
      >
    </div>
  `
})
export default class ApplicationForm {
  private readonly dateInput = viewChild.required<KrdsDateInput, ElementRef<HTMLElement>>(KrdsDateInput, { read: ElementRef })
  readonly calendarKey = signal(0)

  constructor() {
    let returnFocus = false
    afterRenderEffect(onCleanup => {
      const calendar = this.dateInput().nativeElement
      // 달력 버튼이 예시 신청서를 제출하거나 Enter 제출을 가로채지 않도록 한다.
      for (const button of calendar.querySelectorAll<HTMLButtonElement>('button:not([type])')) button.type = 'button'
      const trigger = calendar.querySelector<HTMLButtonElement>('.form-btn-datepicker')!
      if (returnFocus) trigger.focus({ preventScroll: true })
      // 닫힌 달력의 임시 선택은 버리고 확정한 입력값만 유지한다.
      const observer = new MutationObserver(() => {
        if (trigger.getAttribute('aria-expanded') !== 'false') return
        returnFocus = document.activeElement === trigger
        this.calendarKey.update(key => key + 1)
      })
      observer.observe(trigger, { attributes: true, attributeFilter: ['aria-expanded'] })
      onCleanup(() => observer.disconnect())
    })
  }

  form = initial()
  // 업로드 컴포넌트는 상한값 이상을 거부하므로 정확히 10MB까지 허용한다.
  readonly sizeLimit = 10 * 1024 * 1024 + 1
  readonly files = signal<KrdsFileInfo[]>([])
  readonly validCount = computed(() => this.files().filter(file => file.status !== 'error').length)
  readonly invalidFile = computed(() => this.validCount() !== this.files().length)
  readonly submitted = signal(false)
  readonly open = signal(false)
  get nameError() {
    return this.submitted() && !this.form.name.trim() ? '이름을 입력해 주세요.' : ''
  }
  get typeError() {
    return this.submitted() && !this.form.type ? '신청 유형을 선택해 주세요.' : ''
  }
  get agreeError() {
    return this.submitted() && !this.form.agree ? '개인정보 수집·이용에 동의해 주세요.' : ''
  }
  submit() {
    this.submitted.set(true)
    const missing = this.nameError
      ? 'pg-name'
      : this.typeError
        ? 'pg-type'
        : this.invalidFile()
          ? 'pg-files'
          : this.agreeError
            ? 'pg-agree'
            : ''
    if (missing) requestAnimationFrame(() => document.getElementById(missing)?.focus())
    else this.open.set(true)
  }
  reset() {
    this.form = initial()
    this.files.set([])
    this.submitted.set(false)
  }
}
