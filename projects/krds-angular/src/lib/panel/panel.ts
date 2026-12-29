import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  inject,
  input,
  model,
  signal,
  viewChild
} from '@angular/core'

/** 콘텐츠 내 탐색 위치에 쓰는 버튼 아래쪽 끝 값을 마지막으로 쓴 패널 */
let buttonBottomOwner: symbol | null = null
let nextId = 0

async function focusFirst(panel: HTMLElement, cancelled: () => boolean) {
  // 패널이 보여도 자식 링크와 버튼은 아직 visibility 전환 중일 수 있다.
  const transitions = panel
    .getAnimations({ subtree: true })
    .filter(
      animation => 'transitionProperty' in animation && animation.transitionProperty === 'visibility' && animation.playState === 'running'
    )
  await Promise.allSettled(transitions.map(animation => animation.finished))
  if (cancelled() || !panel.isConnected) return

  for (const target of panel.querySelectorAll<HTMLElement>('a[href], button, [tabindex], input, textarea, select')) {
    if (target.tabIndex < 0 || target.matches(':disabled')) continue
    target.focus()
    if (panel.ownerDocument.activeElement === target) break
  }
}

/**
 * KRDS 도움 패널. 도움말 버튼으로 오른쪽 패널을 열고, 접어두기로 닫는다 (`[(open)]`).
 * 원본처럼 보이는 공식 배너·헤더 높이만큼 버튼과 패널 내용을 내려 헤더에 가려지지 않게 하고,
 * 같은 오른쪽에 고정되는 콘텐츠 내 탐색이 버튼 아래에 서도록 버튼 아래쪽 끝을 CSS 변수로 알린다
 *
 * @example <krds-panel [(open)]="helpOpen"><krds-tabs [tabs]="tabs">...</krds-tabs></krds-panel>
 */
@Component({
  selector: 'krds-panel',
  host: {
    class: 'inner help-panel-flexible',
    '[style.--krds-help-panel--header-offset]': "headerOffset() + 'px'"
  },
  template: `
    <button
      #expand
      type="button"
      class="krds-btn small tertiary btn-help-panel expand btn-help-exec"
      (transitionend)="updateOffset()"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="panelId"
      (click)="open.set(true)"
    >
      <i class="svg-icon ico-fold"></i> 도움말
    </button>
    <div #panel [id]="panelId" class="krds-help-panel" [class.expand]="open()">
      <div class="help-panel-wrap">
        <div class="help-conts-area">
          <ng-content />
          <button type="button" class="krds-btn small tertiary btn-help-panel fold" (click)="open.set(false)">
            <span class="sr-only">도움말</span> 접어두기 <i class="svg-icon ico-angle right"></i>
          </button>
        </div>
      </div>
    </div>
  `
})
export class KrdsPanel {
  /** 열림 */
  readonly open = model(false)
  /** 높이만큼 비켜 갈 공식 배너·헤더 */
  readonly headerTopSelector = input('#krds-masthead')
  /** 고정 헤더의 높이를 계산할 때 참조하는 내부 요소의 CSS 선택자 */
  readonly headerInnerSelector = input('#krds-header .header-in')

  protected readonly panelId = `krds-help-panel-${nextId++}`
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel')
  protected readonly headerOffset = signal(0)
  private readonly expand = viewChild.required<ElementRef<HTMLButtonElement>>('expand')
  private readonly document = inject(DOCUMENT)
  private readonly owner = Symbol('KrdsPanel')
  private frame = 0

  constructor() {
    const destroyRef = inject(DestroyRef)
    afterNextRender(() => {
      const update = () => this.updateOffset()
      update()
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', update)
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(this.frame)
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
        // 다른 패널이 쓴 값은 남겨 둔다
        if (buttonBottomOwner === this.owner) this.document.documentElement.style.removeProperty('--krds-help-panel--button-bottom')
      })
    })

    // 초기 렌더링에서는 초점을 옮기지 않고, 외부 [(open)] 변경도 버튼 조작과 함께 처리한다.
    let initialized = false
    afterRenderEffect(onCleanup => {
      const open = this.open()
      if (!initialized) {
        initialized = true
        return
      }
      const panel = this.panel().nativeElement
      const previous = this.document.activeElement
      if (!open) {
        if (panel.contains(previous)) this.expand().nativeElement.focus()
        return
      }
      let cancelled = false
      onCleanup(() => {
        cancelled = true
      })
      void focusFirst(panel, () => cancelled || this.document.activeElement !== previous)
    })
  }

  protected updateOffset() {
    cancelAnimationFrame(this.frame)
    // 레이아웃이 같은 스크롤 이벤트에서 붙이는 scroll-down 클래스를 반영한 뒤 잰다
    this.frame = requestAnimationFrame(() => {
      const masthead = this.document.querySelector<HTMLElement>(this.headerTopSelector())
      const header = this.document.querySelector<HTMLElement>(this.headerInnerSelector())
      const mastheadShown = !!masthead && masthead.getBoundingClientRect().bottom > 0
      const headerHidden = !!this.document.querySelector('.g-wrap.scroll-down')
      const offset = !header ? 0 : mastheadShown ? masthead.offsetHeight + header.offsetHeight : headerHidden ? 0 : header.offsetHeight
      this.headerOffset.set(offset)
      const button = this.expand().nativeElement
      const bottom = parseFloat(getComputedStyle(button).top) + offset + button.offsetHeight
      if (Number.isFinite(bottom)) {
        this.document.documentElement.style.setProperty('--krds-help-panel--button-bottom', `${bottom}px`)
        buttonBottomOwner = this.owner
      }
    })
  }
}
