# 레이아웃 Layout

최상위 컨테이너에 `krdsLayout`을 붙이면 `id="wrap"`과 `g-wrap` 클래스가 적용되고 스크롤 방향을 구분할 수 있습니다.

## 기본

페이지 전체를 감싸는 요소에 `krdsLayout`을 붙이면 KRDS 기준 `id="wrap"`과 `g-wrap` 클래스가 붙고, 창 스크롤 방향에 따라 `scroll-up`/`scroll-down` 클래스를 붙여 헤더를 숨기거나 다시 보여 줍니다. 창 스크롤에 의존하므로 예제를 별도 화면(iframe)에 띄웁니다. 스크롤 위치를 `#container` 요소 기준으로 판단하므로(본문 위쪽에서 50px 넘게 내려온 뒤부터 방향을 봄) 본문은 `id="container"` 요소에 넣습니다. 스크롤할 때 `(scrolled)`로 스크롤 위치·방향을, 레이아웃 크기가 바뀔 때 `(resized)`로 크기를 보냅니다. 예제는 1024px 폭 화면을 축소해 PC 레이아웃으로 보여 줍니다. 1024px 미만 화면에서는 헤더 유틸리티 메뉴, 주 메뉴, 사이드 메뉴가 숨겨지고 전체메뉴 버튼이 표시됩니다.

<DemoFrame src="/frame/layout/basic" title="레이아웃 기본 예제" :height="560" :width="1024" />

<<< ./demos/layout/Basic.ts

## 스크롤 감지 비활성화

`[scrollDetection]="false"`를 지정하면 스크롤 클래스를 붙이지 않습니다.

<DemoFrame src="/frame/layout/scroll-disabled" title="스크롤 감지를 끈 레이아웃 예제" :height="240" />

<<< ./demos/layout/ScrollDisabled.ts

## 상단 메뉴 아래에 본문이 가려지면 무엇을 확인하나요? {#usage-tip}

고정 [헤더](/components/header)의 높이와 본문 시작 위치를 함께 확인하세요. 본문 제목으로 이동할 때는 `scroll-margin-top`에 필요한 여백을 지정합니다.

## Angular에서 스크롤 방향 클래스가 필요 없으면 어떻게 하나요? {#implementation}

최상위 `krdsLayout` 요소에 `[scrollDetection]="false"`를 지정합니다. 내부 컨테이너만 스크롤하는 화면에서도 이 설정을 사용할 수 있습니다.

## API

## KrdsLayout

<ComponentApi name="KrdsLayout" />
