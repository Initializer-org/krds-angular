import { Component } from '@angular/core'
import { KrdsBadge, KrdsButton, KrdsStructuredItem, KrdsStructuredList } from '@krds.ui/angular'

@Component({
  selector: 'demo-structured-list-basic',
  imports: [KrdsBadge, KrdsButton, KrdsStructuredItem, KrdsStructuredList],
  template: `
    <ul krdsStructuredList>
      <li krdsStructuredItem>
        <div class="card-top">
          <span krdsBadge type="bg-light" color="primary">실습</span>
        </div>
        <div class="card-body">
          <a href="/guide/application" class="c-text">
            <p class="c-tit"><span class="span">민원 신청서 예제</span></p>
            <p class="c-txt">본인확인 수단을 고르고 신청 내용을 검토하는 과정을 실습합니다.</p>
            <p class="c-date">
              <strong class="key">실습 환경</strong>
              <span class="value">웹 브라우저</span>
            </p>
          </a>
          <div class="c-btn">
            <button krdsButton variant="secondary" size="medium">신청하기</button>
          </div>
        </div>
        <div class="card-btm">
          <span class="tag">신청서</span>
          <span class="tag">입력 검증</span>
        </div>
        <div class="card-btn">
          <button krdsButton variant="tertiary" size="medium" text><i class="svg-icon ico-share" aria-hidden="true"></i> 공유하기</button>
          <button krdsButton variant="tertiary" size="medium" text><i class="svg-icon ico-like" aria-hidden="true"></i> 찜하기</button>
        </div>
      </li>
    </ul>
  `
})
export default class StructuredListBasic {}
