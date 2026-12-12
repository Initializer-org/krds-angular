# 브레드크럼 Breadcrumb

`nav` 요소에 `krdsBreadcrumb`를 붙이고 `[items]`로 현재 화면까지의 메뉴 계층을 전달합니다.

## 기본

`<nav>`에 `krdsBreadcrumb`를 붙이고 `items`로 경로를 줍니다. 첫 항목은 홈 아이콘과 함께 표시되고(`showHomeIcon`), 마지막 항목은 현재 페이지(`aria-current="page"`)로 표시됩니다. 내비게이션 이름은 `label`(기본 '현재 경로')로 바꿉니다.

항목을 누르면 `(itemClick)`으로 항목과 클릭 이벤트를 보냅니다. 라우터로 이동하려면 `event.preventDefault()`로 기본 이동을 막고 라우터로 옮깁니다.

<div class="demo vp-raw"><AngularDemo name="breadcrumb/Basic" /></div>

<<< ./demos/breadcrumb/Basic.ts

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## Angular 라우트가 바뀌면 경로를 어떻게 갱신하나요? {#implementation}

경로가 바뀔 때 새 `items` 배열을 만들어 `[items]`로 전달합니다. 마지막에는 현재 화면의 제목을 넣고 상위 항목에만 이동 주소를 지정합니다.

## API

## KrdsBreadcrumb

<ComponentApi name="KrdsBreadcrumb" />
