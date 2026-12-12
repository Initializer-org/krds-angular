import { Component } from '@angular/core'
import { KrdsCarousel, KrdsSlide } from '@krds.ui/angular'

@Component({
  selector: 'demo-carousel-fraction',
  imports: [KrdsCarousel, KrdsSlide],
  template: `
    <div style="background-color: #d8e4f2">
      <krds-carousel variant="visual" label="분수형 페이지네이션 캐러셀 예제" pagination="fraction">
        @for (index of slides; track index) {
          <li krdsSlide>
            <div class="in">
              <div class="text">
                <p class="tit">타이틀 영역 {{ index }}</p>
                <p class="txt">컨텐츠 영역 컨텐츠 영역 {{ index }}</p>
                <a href="/guide/application" class="krds-btn primary">신청서 실습</a>
              </div>
              <div class="im">
                <svg
                  width="243"
                  height="178"
                  viewBox="0 0 243 178"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="예시"
                >
                  <rect width="243" height="178" fill="#E6E8EA" />
                </svg>
              </div>
            </div>
          </li>
        }
      </krds-carousel>
    </div>
  `
})
export default class CarouselFraction {
  readonly slides = [1, 2, 3, 4]
}
