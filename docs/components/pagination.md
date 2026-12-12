# 페이지네이션 Pagination

`nav`에 `krdsPagination`을 적용하고 `[(page)]`로 현재 페이지를 관리하며 `max`로 이동 범위를 제한합니다.

## 기본

`<nav>`에 `krdsPagination`을 붙이고 `[(page)]`로 현재 페이지를, `max`로 마지막 페이지를 지정합니다. `label`(기본 '페이지 내비게이션')로 이름 붙인 내비게이션 영역(`nav`)이라, 한 페이지에 내비게이션이 여럿이어도 화면낭독기가 구분합니다. 처음과 마지막 페이지는 늘 보이고, 페이지를 모두 보일 수 없으면 현재 페이지 주변의 `pageRange`개만 보인 채 나머지를 생략 표시로 줄입니다. 페이지 링크를 눌러도 주소는 바뀌지 않고 `page`만 바뀝니다.

<div class="demo vp-raw"><AngularDemo name="pagination/Basic" /></div>

<<< ./demos/pagination/Basic.ts

## 검색 조건을 바꾸면 현재 페이지는 어떻게 하나요? {#usage-tip}

첫 페이지로 이동하고 새 결과 수로 전체 페이지 수를 다시 계산하세요. [표](/components/table)와 페이지 번호를 같은 조회 결과로 갱신하면 빈 페이지에 남는 일을 막을 수 있습니다.

## Angular에서 결과 수가 줄어 현재 페이지가 사라지면 어떻게 하나요? {#implementation}

전체 건수에서 `[max]`를 다시 계산합니다. `[(page)]`의 값이 범위를 벗어나면 마지막 유효 페이지로 옮기고 결과가 없으면 탐색 영역을 숨깁니다.

[실습에서 확인하기 — 페이지 이동과 재조회 시 초기화](/guide/data-lookup)

## API

## KrdsPagination

<ComponentApi name="KrdsPagination" />
