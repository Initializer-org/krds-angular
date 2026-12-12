# 캐러셀 Carousel

`krds-carousel` 안에 `krdsSlide` 항목을 순서대로 넣고 `label`로 슬라이드 묶음의 이름을 지정합니다.

## 기본 (비주얼 배너형)

슬라이드는 `<krds-carousel>` 안에 `<li krdsSlide>`로 한 장씩 넣고, 캐러셀의 이름은 `label`(`aria-label`)로 줍니다. 현재 슬라이드가 아닌 슬라이드는 화면낭독기와 초점 이동에서 빠집니다(`aria-hidden`, `inert`). 현재 위치는 `[(active)]`(0부터)로 주고받을 수 있고, `moreHref`를 주면 더 보기 링크가 붙습니다. 모션 최소화 설정을 켠 사용자에게는 이동 효과를 없앱니다.

<div class="demo vp-raw"><AngularDemo name="carousel/Basic" /></div>

<<< ./demos/carousel/Basic.ts

## 배너형

배너형(`variant="banner"`)은 인디케이터 안에 분수형 페이지네이션과 이전/다음·더 보기 버튼을 배치합니다.

<div class="demo vp-raw"><AngularDemo name="carousel/Banner" /></div>

<<< ./demos/carousel/Banner.ts

## 자동 재생

`autoplay`를 주면 `autoplayDelay`(ms) 간격으로 넘어갑니다. 자동 재생 중에는 정지 버튼이 노출되며, 정지하면 재생 버튼으로 바뀝니다. 마우스 오버나 키보드 포커스가 캐러셀 안에 있는 동안에는 자동 재생이 멈춥니다. 재생·정지 버튼을 누르면 `(play)`·`(stop)`이 발생합니다.

<div class="demo vp-raw"><AngularDemo name="carousel/Autoplay" /></div>

<<< ./demos/carousel/Autoplay.ts

## 순환 없음

`[loop]="false"`로 순환을 끄면 처음과 마지막 슬라이드에서 이전/다음 버튼이 비활성화됩니다.

<div class="demo vp-raw"><AngularDemo name="carousel/NoLoop" /></div>

<<< ./demos/carousel/NoLoop.ts

## 분수형 페이지네이션

페이지네이션 방식은 형태와 무관하게 `pagination`(`bullets`·`fraction`·`none`)으로 바꿀 수 있습니다. 기본은 비주얼 배너형이 `bullets`, 배너형이 `fraction`입니다.

<div class="demo vp-raw"><AngularDemo name="carousel/Fraction" /></div>

<<< ./demos/carousel/Fraction.ts

## 꼭 읽어야 하는 공지도 슬라이드에 넣어도 되나요? {#usage-tip}

자동으로 넘어가면 내용을 놓칠 수 있습니다. 서비스 중단처럼 즉시 알아야 할 소식은 [긴급 공지](/components/critical-alerts)로 화면에 계속 표시하세요.

## Angular에서 자동 재생 버튼의 이름을 바꾸려면? {#implementation}

`krds-carousel`의 `playLabel`과 `stopLabel`에 각각 ‘소식 재생’, ‘소식 멈춤’처럼 대상과 동작을 적습니다.

## API

## KrdsCarousel

<ComponentApi name="KrdsCarousel" />

## KrdsSlide

<ComponentApi name="KrdsSlide" />
