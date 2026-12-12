# 사이드 메뉴 Side navigation

`nav`에 `krdsSideNavigation`을 적용하고 `heading`과 `aria-label`로 사이드 메뉴의 제목과 탐색 영역 이름을 지정합니다.

## 기본

`<nav>`에 `krdsSideNavigation`을 붙이고, 메뉴 제목은 `heading`으로, 메뉴 이름은 `aria-label`로 줍니다. 메뉴 항목 배열은 `[(items)]`로 주고받습니다.

예제에서 2단계 ‘온라인 신청’을 펼치면 하위 목록이 나타납니다. 그 안의 3단계 ‘온라인 신청 안내’를 누르면 `subItems`에 담긴 로그인, 신청서, 조회 링크가 팝업으로 열립니다. `expanded`로 처음에 열어 둘 항목을 지정합니다. 펼치거나 접으면 `items`에 새 상태가 반영되고, 상위 메뉴를 접으면 팝업도 닫힙니다.

4단계 팝업을 열면 팝업 제목으로 초점이 옮겨 가고, 제목을 눌러 닫으면 팝업을 연 버튼으로 초점이 돌아옵니다. Tab으로 팝업을 벗어나거나 팝업 밖을 누르면 팝업이 닫히고, 초점은 옮겨 간 곳에 그대로 둡니다.

<div class="demo vp-raw"><AngularDemo name="side-navigation/Basic" /></div>

<<< ./demos/side-navigation/Basic.ts

## 하위 메뉴가 없는 링크 {#_2depth-링크}

`subItems`가 없는 2단계 항목은 링크로 렌더링됩니다. 링크를 누르면 `(itemClick)`으로 항목과 클릭 이벤트를 보내므로, 라우터로 이동하거나 다른 동작을 하려면 `event.preventDefault()`로 기본 이동을 막습니다. 3단계·4단계 링크도 같습니다.

<div class="demo vp-raw"><AngularDemo name="side-navigation/TwoDepthLink" /></div>

<<< ./demos/side-navigation/TwoDepthLink.ts

## 여러 개 배치

한 페이지에 여러 개를 두어도 내부 id는 겹치지 않습니다. `aria-label`로 각 메뉴를 구분합니다.

<div class="demo vp-raw"><AngularDemo name="side-navigation/Multiple" /></div>

<<< ./demos/side-navigation/Multiple.ts

## 현재 메뉴와 상위 메뉴를 어떻게 구분하나요? {#usage-tip}

현재 경로에 해당하는 항목만 선택 상태로 표시하고 상위 그룹은 펼쳐 둡니다. 사이트 전체에서의 위치는 [브레드크럼](/components/breadcrumb)으로 보여 주세요.

## Angular에서 하위 메뉴를 갱신하려면? {#implementation}

`[(items)]`와 연결한 시그널에서 대상 항목의 `subItems`를 바꾼 새 배열을 반환합니다. 나머지 항목의 펼침 상태는 유지하세요.

## API

## KrdsSideNavigation

<ComponentApi name="KrdsSideNavigation" />
