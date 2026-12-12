import { Component } from '@angular/core'
import { KrdsLanguageSwitcher, type KrdsLanguage } from '@krds.ui/angular'

@Component({
  selector: 'demo-language-switcher-external',
  imports: [KrdsLanguageSwitcher],
  template: `
    <div style="height: 400px; padding: 50px">
      <krds-language-switcher type="external" [languages]="languages"> MDN HTML 문서 언어 선택 </krds-language-switcher>
    </div>
  `
})
export default class LanguageSwitcherExternal {
  readonly languages: KrdsLanguage[] = [
    { code: 'ko', name: '한국어', url: 'https://developer.mozilla.org/ko/docs/Web/HTML' },
    { code: 'en', name: 'English (영어)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    { code: 'zh', name: '中文 (중국어)', url: 'https://developer.mozilla.org/zh-CN/docs/Web/HTML' },
    { code: 'ja', name: '日本語 (일본어)', url: 'https://developer.mozilla.org/ja/docs/Web/HTML' },
    { code: 'fr', name: 'français (프랑스어)', url: 'https://developer.mozilla.org/fr/docs/Web/HTML' }
  ]
}
