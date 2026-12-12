import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { KrdsButton, KrdsInput, KrdsFormGroup, KrdsSpinner } from '@krds.ui/angular'

async function findServices(query: string, fail: boolean) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (fail) throw new Error('모의 통신 오류')
  return ['등본 발급', '전입신고', '여권 재발급'].filter(name => name.includes(query.trim()))
}

@Component({
  selector: 'demo-data-lookup',
  imports: [FormsModule, KrdsInput, KrdsButton, KrdsFormGroup, KrdsSpinner],
  template: `
    <form class="fieldset" (ngSubmit)="search()" (input)="status.set('idle')">
      <krds-form-group label="민원 검색어">
        <input krdsInput name="query" [(ngModel)]="query" [disabled]="status() === 'loading'" />
      </krds-form-group>
      <div>
        <button krdsButton type="submit" [disabled]="status() === 'loading'">{{ status() === 'error' ? '다시 조회' : '조회' }}</button>
        <button krdsButton type="button" variant="secondary" [disabled]="status() === 'loading'" (click)="search(true)">오류 재현</button>
      </div>
      @if (status() === 'loading') {
        <div style="position:relative;height:100px"><krds-spinner label="민원 조회 중" /></div>
      }
      <p role="status">
        @if (status() === 'error') {
          조회에 실패했습니다. 다시 조회해 주세요.
        }
        @if (status() === 'done') {
          {{ rows().length ? '검색 결과 ' + rows().length + '건' : '검색 결과가 없습니다.' }}
        }
      </p>
      @if (status() === 'done' && rows().length) {
        <ul>
          @for (name of rows(); track name) {
            <li>{{ name }}</li>
          }
        </ul>
      }
    </form>
  `
})
export default class DataLookup {
  readonly query = signal('')
  readonly rows = signal<string[]>([])
  readonly status = signal<'idle' | 'loading' | 'done' | 'error'>('idle')

  async search(fail = false) {
    if (this.status() === 'loading') return
    this.status.set('loading')
    this.rows.set([])
    try {
      this.rows.set(await findServices(this.query(), fail))
      this.status.set('done')
    } catch {
      this.status.set('error')
    }
  }
}
