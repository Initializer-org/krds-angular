import { Component, ElementRef, afterNextRender, afterRenderEffect, signal, viewChild } from '@angular/core'
import { KrdsAccordion, KrdsAccordionItem, KrdsButton, KrdsCoachMark, KrdsContextualHelp, KrdsPanel, KrdsTooltip } from '@krds.ui/angular'

@Component({
  selector: 'pg-assistance',
  imports: [KrdsAccordion, KrdsAccordionItem, KrdsButton, KrdsCoachMark, KrdsContextualHelp, KrdsPanel, KrdsTooltip],
  template: `
    <h3 class="sr-only">신청서 도움말</h3>
    <div class="pg-row">
      <krds-tooltip content="예시 화면에서는 본인 인증이나 실제 민원 신청을 진행하지 않습니다.">본인 인증 안내</krds-tooltip>
      <div class="pg-context">
        수령 방법
        <krds-contextual-help heading="수령 방법 안내" position="bottom center">
          <p>예시 신청서에서 온라인, 우편, 방문 중 한 가지를 선택할 수 있습니다. 실제 서류는 발송되지 않습니다.</p>
        </krds-contextual-help>
      </div>
      <krds-panel
        #panel
        [open]="panelOpen()"
        (openChange)="togglePanel($event)"
        (keydown.escape)="togglePanel(false)"
        (click)="onPanelClick($event)"
        (focusout)="onPanelBlur($event)"
      >
        <div class="help-conts-area-inner">
          <div class="conts-area help-conts">
            <div class="conts-wrap">
              <h4 class="help-title">작성 전 확인하세요</h4>
              <p>이름, 신청 유형, 개인정보 수집·이용 동의는 필수입니다. 실제 개인정보 대신 예시를 사용하세요.</p>
              <p>신청이 되지 않으면 빨간색으로 표시된 항목을 확인하세요. 첨부 파일은 한 개당 10MB까지 선택할 수 있습니다.</p>
              <ul class="link-list">
                <li><a href="/components/file-upload" class="krds-btn small link basic">파일 업로드 예제 보기</a></li>
                <li><a href="/components/panel" class="krds-btn small link basic">도움 패널 문서 보기</a></li>
              </ul>
            </div>
          </div>
        </div>
      </krds-panel>
    </div>
    <div class="pg-section" (keydown.escape)="end()">
      <h3>신청서 작성 따라하기</h3>
      <button
        #start
        krdsButton
        type="button"
        variant="secondary"
        size="medium"
        [attr.aria-expanded]="step() !== null"
        (click)="step.set(step() === null ? 1 : null)"
      >
        {{ step() === null ? '따라하기 시작' : '따라하기 닫기' }}
      </button>
      @if (step(); as current) {
        <div #guide class="pg-coach" aria-live="polite">
          <h4 class="sr-only">신청서 작성 순서</h4>
          @for (item of steps; track item.id) {
            <krds-coach-mark [steps]="steps" [step]="item.id" [(current)]="step" (closed)="end()" />
          }
          @if (current === steps.length) {
            <button type="button" class="pg-coach-finish" krdsButton size="small" (click)="end(true)">신청서 작성하기</button>
          }
        </div>
      }
    </div>
    <div class="pg-section">
      <h3>자주 묻는 질문</h3>
      <div krdsAccordion headingLevel="4">
        <krds-accordion-item value="demo" label="실제 민원을 신청할 수 있나요?"
          >체험용 화면입니다. 입력한 정보와 첨부 파일은 저장하거나 전송하지 않습니다.</krds-accordion-item
        >
        <krds-accordion-item value="package" label="어떤 패키지를 설치하나요?">
          <code>npm install &#64;krds.ui/angular</code>로 설치합니다. <a href="/guide/getting-started">설치와 스타일 설정 보기</a>
        </krds-accordion-item>
      </div>
    </div>
  `
})
export default class Assistance {
  readonly panelOpen = signal(false)
  readonly step = signal<number | null>(null)
  readonly steps = [
    { id: 1, title: '필수 항목 입력', description: '이름을 입력하고 신청 유형을 선택하세요. 예시에는 가상의 정보를 사용하세요.' },
    { id: 2, title: '서류 첨부', description: '파일 선택을 누르거나 예시 파일을 끌어 놓으세요. 첨부한 파일은 삭제할 수 있습니다.' },
    {
      id: 3,
      title: '신청 내용 확인',
      description: '동의 항목을 체크하고 예시 신청하기를 누르세요. 아래 버튼을 누르면 신청서로 이동합니다.'
    }
  ]
  private readonly guide = viewChild<ElementRef<HTMLElement>>('guide')
  private readonly start = viewChild.required<ElementRef<HTMLButtonElement>>('start')
  private readonly panel = viewChild.required('panel', { read: ElementRef<HTMLElement> })

  constructor() {
    afterRenderEffect(() => {
      if (this.step() === 1) this.guide()?.nativeElement.querySelector<HTMLElement>('.coach-tit')?.focus()
    })
    afterNextRender(() => {
      const host: HTMLElement = this.panel().nativeElement
      const trigger = host.querySelector('button')!
      trigger.setAttribute('aria-label', '신청서 도움말')
      trigger.setAttribute('aria-controls', 'pg-help-panel')
      trigger.setAttribute('aria-expanded', 'false')
      const content = host.querySelector('.krds-help-panel')!
      content.id = 'pg-help-panel'
      content.setAttribute('role', 'complementary')
      content.setAttribute('aria-label', '신청서 작성 도움말')
    })
  }

  togglePanel(open: boolean, restore = true) {
    this.panelOpen.set(open)
    const host: HTMLElement = this.panel().nativeElement
    const trigger = host.querySelector('button')!
    trigger.setAttribute('aria-expanded', String(open))
    if (open)
      requestAnimationFrame(() => {
        if (this.panelOpen()) host.querySelector<HTMLButtonElement>('.fold')?.focus({ preventScroll: true })
      })
    else if (restore) trigger.focus()
  }

  onPanelClick(event: MouseEvent) {
    if ((event.target as Element).id === 'pg-help-panel') this.togglePanel(false)
  }

  onPanelBlur(event: FocusEvent) {
    const next = event.relatedTarget
    if (this.panelOpen() && next instanceof Node && !this.panel().nativeElement.contains(next)) this.togglePanel(false, false)
  }

  end(goToForm = false) {
    if (!this.step()) return
    this.step.set(null)
    if (goToForm) document.getElementById('pg-name')?.focus()
    else this.start().nativeElement.focus()
  }
}
