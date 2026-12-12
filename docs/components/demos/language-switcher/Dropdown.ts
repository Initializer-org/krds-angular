import { Component } from '@angular/core'
import { KrdsDropdown } from '@krds.ui/angular'

@Component({
  selector: 'demo-language-switcher-dropdown',
  imports: [KrdsDropdown],
  template: `
    <div style="height: 240px; padding: 50px">
      <div krdsDropdown #menu="krdsDropdown">
        <button type="button" class="krds-btn small text drop-btn">실습 예제 <i class="svg-icon ico-toggle" aria-hidden="true"></i></button>
        <div class="drop-menu">
          <div class="drop-in">
            <ul class="drop-list">
              <li><a href="/guide/login" class="item-link" (click)="menu.close(true)">로그인</a></li>
              <li><a href="/guide/application" class="item-link" (click)="menu.close(true)">신청서</a></li>
              <li><a href="/guide/data-lookup" class="item-link" (click)="menu.close(true)">조회</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `
})
export default class LanguageSwitcherDropdown {}
