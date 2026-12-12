import { Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core'
import { KrdsButton } from '@krds.ui/angular'

export const introductions = [
  {
    code: 'ko',
    name: '한국어',
    title: '컴포넌트 플레이그라운드',
    intro: '민원 신청서를 작성하고 처리 단계를 바꿔 보세요. 입력 오류부터 파일 첨부, 도움말까지 한 화면에서 체험할 수 있습니다.',
    notice: '입력한 정보와 첨부 파일은 서버로 전송하지 않습니다.'
  },
  {
    code: 'en',
    name: 'English',
    title: 'Component playground',
    intro: 'Fill in a sample application, attach files and explore the steps in the review process. The examples below are in Korean.',
    notice: 'Your information and files stay in your browser.'
  },
  {
    code: 'zh',
    name: '中文',
    title: '组件体验区',
    intro: '填写模拟申请表、添加附件并查看办理进度。以下示例使用韩语。',
    notice: '您输入的信息和附件不会发送到服务器。'
  },
  {
    code: 'ja',
    name: '日本語',
    title: 'コンポーネント体験',
    intro: '申請フォームの入力、ファイルの添付、手続きの流れを体験できます。以下の例は韓国語です。',
    notice: '入力した情報と添付ファイルはサーバーに送信されません。'
  }
]
const slides = [
  {
    title: '민원 신청 연습',
    text: '필수 항목을 비워 두고 신청하면 오류 안내와 포커스 이동을 확인할 수 있습니다.',
    href: '#pg-form',
    link: '신청서 작성하기'
  },
  {
    title: '처리 상태 확인',
    text: '접수부터 완료까지 단계별 표시와 목록을 불러오는 과정을 살펴보세요.',
    href: '#pg-feedback',
    link: '피드백 체험하기'
  },
  {
    title: '처음 사용하는 분께',
    text: '따라하기 가이드와 도움 패널에서 신청서 작성 순서를 확인하세요.',
    href: '#pg-help',
    link: '도움말 보기'
  }
]

@Component({
  selector: 'pg-introduction',
  imports: [KrdsButton],
  template: `
    @let copy = text();
    <div class="pg-title-row">
      <h1 class="pg-title" [lang]="copy.code">{{ copy.title }}</h1>
      @if (canSpeak) {
        <div>
          <button krdsButton variant="tertiary" size="small" type="button" (click)="toggleSpeech()">
            <i class="svg-icon" [class.ico-stop]="reading()" [class.ico-volume]="!reading()" aria-hidden="true"></i>
            {{ reading() ? '읽기 중지' : '안내 듣기' }}
          </button>
          @if (failed()) {
            <p role="status">이 기기에서 선택한 언어를 읽을 수 없습니다.</p>
          }
        </div>
      }
    </div>
    <div [lang]="copy.code" aria-live="polite" class="pg-intro">
      <p>{{ copy.intro }}</p>
      <p>{{ copy.notice }}</p>
    </div>
    <section class="pg-notice" aria-label="체험 안내" aria-roledescription="슬라이드">
      @let slide = slides[index()];
      <div aria-live="polite" aria-atomic="true">
        <h2>{{ slide.title }}</h2>
        <p>{{ slide.text }}</p>
        <a [href]="slide.href">{{ slide.link }} <i class="svg-icon ico-angle right" aria-hidden="true"></i></a>
      </div>
      <div class="pg-row">
        <button type="button" aria-label="이전 안내" (click)="move(-1)"><i class="svg-icon ico-angle left" aria-hidden="true"></i></button>
        <span>{{ index() + 1 }} / {{ slides.length }}</span>
        <button type="button" aria-label="다음 안내" (click)="move(1)"><i class="svg-icon ico-angle right" aria-hidden="true"></i></button>
      </div>
    </section>
  `
})
export default class Introduction {
  readonly language = input.required<string>()
  readonly text = computed(() => introductions.find(item => item.code === this.language()) ?? introductions[0])
  readonly slides = slides
  readonly index = signal(0)
  readonly canSpeak = !!window.speechSynthesis && !!window.SpeechSynthesisUtterance
  readonly reading = signal(false)
  readonly failed = signal(false)
  private speech?: SpeechSynthesisUtterance

  constructor() {
    effect(() => {
      this.language()
      this.stop()
      this.failed.set(false)
    })
    inject(DestroyRef).onDestroy(() => this.stop())
  }

  move(delta: number) {
    this.index.update(i => (i + delta + slides.length) % slides.length)
  }

  // 기본 음성 버튼의 언어는 한국어로 고정돼 있어 이 예제에서는 선택한 소개 언어를 브라우저에 전달한다.
  toggleSpeech() {
    if (this.speech) return this.stop()
    const { intro, notice, code } = this.text()
    const speech = new SpeechSynthesisUtterance(intro + ' ' + notice)
    speech.lang = code
    speech.onend = () => {
      this.speech = undefined
      this.reading.set(false)
    }
    speech.onerror = () => {
      this.speech = undefined
      this.reading.set(false)
      this.failed.set(true)
    }
    this.speech = speech
    this.failed.set(false)
    this.reading.set(true)
    window.speechSynthesis.speak(speech)
  }

  private stop() {
    if (!this.speech) return
    this.speech.onend = this.speech.onerror = null
    this.speech = undefined
    window.speechSynthesis.cancel()
    this.reading.set(false)
  }
}
