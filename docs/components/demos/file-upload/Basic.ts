import { Component, signal } from '@angular/core'
import { KrdsFileUpload, type KrdsFileInfo } from '@krds.ui/angular'

@Component({
  selector: 'demo-file-upload-basic',
  imports: [KrdsFileUpload],
  template: `<krds-file-upload
    heading="증빙 서류 첨부"
    description="연습용 파일을 선택해 목록에 추가하거나 삭제해 보세요."
    [(files)]="files"
  />`
})
export default class FileUploadBasic {
  readonly files = signal<KrdsFileInfo[]>([])
}
