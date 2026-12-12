import { Component } from '@angular/core'
import { KrdsTable, type KrdsTableColumn } from '@krds.ui/angular'

interface Row {
  title: string
  content: string
}

@Component({
  selector: 'demo-table-basic',
  imports: [KrdsTable],
  template: ` <krds-table caption="민원 신청 단계별 준비 사항" tableClass="col data" [columns]="columns" [rows]="rows" /> `
})
export default class TableBasic {
  readonly columns: KrdsTableColumn<Row>[] = [
    { name: 'title', label: '신청 단계', field: 'title', headerStyle: 'width: 30%' },
    { name: 'content', label: '준비 사항', field: 'content' }
  ]
  readonly rows: Row[] = [
    {
      title: '신청서 작성',
      content: '발급 용도와 제출 기관을 입력하고 수령 방법을 선택합니다.'
    },
    { title: '서류 첨부', content: '파일 형식과 용량을 확인한 뒤 증빙 서류를 첨부합니다.' },
    { title: '접수 확인', content: '제출 후 접수번호를 기록하고 신청 내역에서 처리 상태를 확인합니다.' }
  ]
}
