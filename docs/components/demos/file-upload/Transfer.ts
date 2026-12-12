import { Component, computed, signal } from '@angular/core'
import { KrdsCheckbox, KrdsControl, KrdsFileUpload, type KrdsFileInfo } from '@krds.ui/angular'

@Component({
  selector: 'demo-file-upload-transfer',
  imports: [KrdsCheckbox, KrdsControl, KrdsFileUpload],
  template: `
    <krds-checkbox><input #fail type="checkbox" krdsControl />모의 전송 실패 재현</krds-checkbox>
    <krds-file-upload
      heading="증빙 서류 전송 실습"
      description="선택한 파일은 서버로 전송하지 않습니다."
      [(files)]="files"
      (fileAdded)="upload($event, fail.checked)"
    />
    <p role="status">전송 완료 {{ completed() }}개</p>
  `
})
export default class FileUploadTransfer {
  readonly files = signal<KrdsFileInfo[]>([])
  readonly completed = computed(() => this.files().filter(item => item.status === 'completed').length)

  private update(id: string, status: KrdsFileInfo['status'], errorMessage?: string) {
    this.files.update(files => files.map(item => (item.id === id ? { ...item, status, errorMessage } : item)))
  }

  private async send(body: FormData, simulateFailure: boolean) {
    // 실제 연동 시 fetch 요청으로 교체하고 응답의 ok를 확인합니다.
    await new Promise(resolve => setTimeout(resolve, 700))
    if (simulateFailure || !body.has('file')) throw new Error('전송 실패')
  }

  async upload(item: KrdsFileInfo, simulateFailure: boolean) {
    const body = new FormData()
    body.append('file', item.file)
    this.update(item.id, 'uploading')
    try {
      await this.send(body, simulateFailure)
      this.update(item.id, 'completed')
    } catch {
      this.update(item.id, 'error', '모의 전송에 실패했습니다. 파일을 삭제한 뒤 다시 선택하세요.')
    }
  }
}
