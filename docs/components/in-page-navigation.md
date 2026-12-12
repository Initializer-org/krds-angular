# 콘텐츠 내 탐색 In-page navigation

`krds-in-page-navigation`에 `[items]`로 섹션 경로를 전달하고 `heading`과 `caption`으로 페이지 제목과 목차를 구분합니다.

## 기본

`items`로 같은 페이지 섹션의 `#id`와 문구를 줍니다. 위쪽 머리 문구는 `caption`(기본 '이 페이지의 구성'), 페이지 제목은 `heading`으로 주고, 목차 아래에 신청 링크를 추가하려면 링크를 감싸는 요소에 `krdsInPageAction`을 붙입니다. 목록은 `caption`(없으면 `heading`)으로 이름 붙인 내비게이션 영역(`nav`)입니다.

`#id` 항목을 누르면 고정 헤더(`headerTopSelector`, `headerInnerSelector`) 높이만큼 비켜 해당 섹션으로 부드럽게 스크롤하고, 키보드(Enter·Space)로 고르면 그 섹션의 제목으로 초점을 옮겨 이어서 읽게 합니다. `autoActive`(기본 켬)면 창 스크롤 위치에 따라 현재 섹션 항목을 `aria-current`로 표시하고, 끄면 항목의 `active`를 그대로 표시합니다. 누른 항목은 `(itemClick)`으로 받습니다.

화면에 고정되고 창 스크롤에 맞춰 현재 섹션을 표시하므로 예제를 별도 화면(iframe)에 띄웁니다. 768px 이상 화면에서는 본문 오른쪽에 고정되고 그보다 좁으면 본문 위에 표시됩니다. 이 예제는 800px 폭 화면을 축소해 보여 줍니다. KRDS 레이아웃(`#container.krds-in-page-navigation-type > .inner.in-between > .contents`) 안에 배치해야 합니다.

<DemoFrame src="/frame/in-page-navigation/basic" title="콘텐츠 내 탐색 기본 예제" :height="620" :width="800" />

<<< ./demos/in-page-navigation/Basic.ts

## 목차를 눌러도 해당 섹션으로 이동하지 않는 이유는 무엇인가요? {#usage-tip}

목차의 `#process`와 본문 제목의 `id="process"`처럼 철자와 대소문자를 맞추고 중복 ID를 제거하세요. 페이지 간 이동에는 [사이드 메뉴](/components/side-navigation)를 사용합니다.

## Angular에서 목차 이동 후 제목이 헤더에 가려지면 어떻게 하나요? {#implementation}

`headerInnerSelector`가 실제 고정 헤더의 내부 요소를 찾도록 CSS 선택자를 지정합니다. 상단 배너도 있으면 `headerTopSelector`를 함께 확인하세요.

## API

## KrdsInPageNavigation

<ComponentApi name="KrdsInPageNavigation" />

## KrdsInPageAction

<ComponentApi name="KrdsInPageAction" />
