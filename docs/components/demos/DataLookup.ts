import { Component, computed, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  KrdsButton,
  KrdsInput,
  KrdsFormGroup,
  KrdsSpinner,
  KrdsPagination,
  KrdsStructuredList,
  KrdsStructuredItem,
  KrdsTable,
  type KrdsTableColumn
} from '@krds.ui/angular'

async function findServices(query: string, fail: boolean) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (fail) throw new Error('모의 통신 오류')
  return [
    { name: '등본 발급', method: '온라인' },
    { name: '전입신고', method: '온라인 또는 방문' },
    { name: '여권 재발급', method: '방문' }
  ].filter(row => row.name.includes(query.trim()))
}

@Component({
  selector: 'demo-data-lookup',
  imports: [
    FormsModule,
    KrdsInput,
    KrdsButton,
    KrdsFormGroup,
    KrdsSpinner,
    KrdsPagination,
    KrdsStructuredList,
    KrdsStructuredItem,
    KrdsTable
  ],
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
    </form>
    @if (status() === 'done' && rows().length) {
      <button krdsButton type="button" variant="secondary" (click)="cards.set(!cards())">
        {{ cards() ? '표로 보기' : '카드로 보기' }}
      </button>
      @if (cards()) {
        <ul krdsStructuredList>
          @for (item of items(); track item.name) {
            <li krdsStructuredItem>
              <div class="card-body">
                <div class="c-text">
                  <p class="c-tit">{{ item.name }}</p>
                  <p class="c-txt">{{ item.method }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      } @else {
        <krds-table caption="조회한 민원과 신청 방법" tableClass="col data" [columns]="columns" [rows]="items()" />
      }
      @if (pages() > 1) {
        <nav krdsPagination [max]="pages()" [(page)]="page"></nav>
      }
    }
  `
})
export default class DataLookup {
  readonly query = signal('')
  readonly rows = signal<{ name: string; method: string }[]>([])
  readonly page = signal(1)
  readonly cards = signal(false)
  readonly columns: KrdsTableColumn<{ name: string; method: string }>[] = [
    { name: 'name', field: 'name', label: '민원명' },
    { name: 'method', field: 'method', label: '신청 방법' }
  ]
  readonly size = 2
  readonly pages = computed(() => Math.ceil(this.rows().length / this.size))
  readonly items = computed(() => this.rows().slice((this.page() - 1) * this.size, this.page() * this.size))
  readonly status = signal<'idle' | 'loading' | 'done' | 'error'>('idle')

  async search(fail = false) {
    if (this.status() === 'loading') return
    this.page.set(1)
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
