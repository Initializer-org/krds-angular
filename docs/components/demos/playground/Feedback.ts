import { Component, DestroyRef, inject, input, signal } from '@angular/core'
import {
  KrdsBadge,
  KrdsButton,
  KrdsCriticalAlerts,
  KrdsSpinner,
  KrdsStep,
  KrdsStepIndicator,
  KrdsTag,
  KrdsTagGroup
} from '@krds.ui/angular'

const conditions = ['서울특별시', '복지', '청년']

@Component({
  selector: 'pg-feedback',
  imports: [KrdsBadge, KrdsButton, KrdsCriticalAlerts, KrdsSpinner, KrdsStep, KrdsStepIndicator, KrdsTag, KrdsTagGroup],
  template: `
    <krds-critical-alerts type="info" message="점검 안내 예시입니다. 점검 중에는 신청서를 임시 저장할 수 없습니다." />
    <div class="pg-section">
      <h3>신청 진행 단계</h3>
      <ol krdsStepIndicator [current]="step()">
        @for (title of steps; track title; let i = $index) {
          <li krdsStep [step]="i + 1 + '단계'">{{ title }}</li>
        }
      </ol>
      <div class="pg-links">
        <button type="button" krdsButton variant="tertiary" [disabled]="step() === 0" (click)="step.set(step() - 1)">이전 단계</button>
        <button type="button" krdsButton [disabled]="step() === steps.length - 1" (click)="step.set(step() + 1)">다음 단계</button>
      </div>
      <div class="pg-row" role="status">
        <p>현재 단계: {{ step() + 1 }} / {{ steps.length }}</p>
        <span krdsBadge size="medium" type="bg-light" [color]="step() === steps.length - 1 ? 'success' : 'information'">{{
          steps[step()]
        }}</span>
      </div>
    </div>
    <div class="pg-section">
      <h3>검색 조건</h3>
      <p class="pg-hint">태그를 지운 뒤 마지막으로 삭제한 조건을 되돌려 보세요.</p>
      <div class="pg-row">
        <div krdsTagGroup #tags>
          @for (filter of filters(); track filter) {
            <krds-tag (remove)="remove(filter, tags)">{{ filter }}</krds-tag>
          } @empty {
            <span>선택한 조건이 없습니다.</span>
          }
        </div>
        <button
          type="button"
          krdsButton
          text
          size="small"
          [disabled]="filters().length === conditions.length"
          (click)="restore(tags, true)"
        >
          전체 복원
        </button>
      </div>
      @if (removed()) {
        <div class="pg-snackbar">
          <span role="status">‘{{ removed() }}’ 조건을 삭제했습니다.</span>
          <button id="pg-undo" type="button" krdsButton text size="small" (click)="restore(tags, false)">되돌리기</button>
        </div>
      }
    </div>
    <div class="pg-section">
      <h3>처리 결과 조회</h3>
      <div class="pg-row">
        <button type="button" krdsButton variant="secondary" size="medium" [disabled]="state() === 'loading'" (click)="load()">
          처리 결과 불러오기
        </button>
        @if (state() === 'loading') {
          <krds-spinner class="pg-spinner" label="결과 확인 중" />
        }
      </div>
      <div role="status">
        @if (state() === 'done') {
          <p class="pg-toast">예시 민원 {{ count() }}건을 확인했습니다. <a href="#pg-navigation">처리 내역 보기</a></p>
        }
      </div>
    </div>
  `
})
export default class Feedback {
  readonly count = input.required<number>()
  readonly step = signal(0)
  readonly steps = ['신청', '서류 검토', '처리', '완료']
  readonly conditions = conditions
  readonly filters = signal(conditions)
  readonly removed = signal('')
  readonly state = signal<'idle' | 'loading' | 'done'>('idle')
  private timer?: number

  constructor() {
    inject(DestroyRef).onDestroy(() => window.clearTimeout(this.timer))
  }

  remove(filter: string, tags: HTMLElement) {
    const index = this.filters().indexOf(filter)
    this.removed.set(filter)
    this.filters.update(items => items.filter(item => item !== filter))
    requestAnimationFrame(() => {
      const buttons = tags.querySelectorAll('button')
      const next = buttons[index] ?? buttons[index - 1] ?? document.getElementById('pg-undo')
      next?.focus()
    })
  }

  restore(tags: HTMLElement, all: boolean) {
    const restored = conditions.filter(item => all || item === this.removed() || this.filters().includes(item))
    const index = all ? 0 : restored.indexOf(this.removed())
    this.filters.set(restored)
    this.removed.set('')
    requestAnimationFrame(() => tags.querySelectorAll('button')[index]?.focus())
  }

  load() {
    this.state.set('loading')
    this.timer = window.setTimeout(() => this.state.set('done'), 1500)
  }
}
