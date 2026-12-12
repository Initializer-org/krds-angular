# 구조화 목록 Structured list

목록에 `krdsStructuredList`를 붙이고 신청 건마다 `krdsStructuredItem`을 지정해 카드 목록을 만듭니다.

## 기본

`<ul krdsStructuredList>` 안에 항목마다 `<li krdsStructuredItem>`을 둡니다. 항목 안은 KRDS 영역 클래스 `card-top`, `card-body`, `card-btm`, `card-btn`을 붙인 요소로 나누고, 필요한 영역만 넣습니다. 기본은 한 줄에 항목 하나(전체 폭)이고, `[full]="false"`면 한 줄에 여러 항목을 둡니다(PC 3개, 태블릿 2개, 모바일 1개).

<div class="demo vp-raw"><AngularDemo name="structured-list/Basic" /></div>

<<< ./demos/structured-list/Basic.ts

## 뱃지만 있는 구조

<div class="demo vp-raw"><AngularDemo name="structured-list/SimpleBadge" /></div>

<<< ./demos/structured-list/SimpleBadge.ts

## 표형

같은 목록을 표로 보여 주는 형태입니다(원본 KRDS v1.1.0). 목록 위 도구 막대(`.search-list-top`)에 전체선택·일괄 작업 버튼과 목록 표시 개수·정렬 기준을 두고, 아래에 표와 페이지네이션을 둡니다. 정렬 기준은 PC에서 버튼, 모바일에서 셀렉트로 바뀝니다. 표는 `krds-table`의 셀 템플릿(`<ng-template krdsCell="열 이름">`)으로 행마다 체크박스와 다운로드 버튼을 넣고, 도구 막대의 체크박스·버튼·셀렉트와 페이지네이션도 컴포넌트로 조합합니다. 전체선택은 지금 페이지의 행 기준입니다.

넓은 화면을 전제로 한 형태라 예제를 1200px 폭의 별도 화면(iframe)에 띄웁니다.

<DemoFrame src="/frame/structured-list/table" title="구조화 목록 표형 예제" :height="360" :width="1200" />

<<< ./demos/structured-list/TableType.ts

## 신청 내역은 카드와 표 중 어느 쪽이 좋나요? {#usage-tip}

각 신청의 상세 설명과 작업 버튼을 함께 보여 줄 때는 카드를 사용합니다. 날짜나 금액을 항목끼리 비교하는 것이 중요하다면 [표](/components/table)가 적합합니다.

## Angular에서 카드 목록 갱신 시 같은 요소를 재사용하려면? {#implementation}

`krdsStructuredList` 안에서 `@for (item of items; track item.id)`로 반복합니다. 각 `li`에 `krdsStructuredItem`을 붙이세요.

[실습에서 확인하기 — 검색 결과를 카드로 전환하기](/guide/data-lookup)

## API

## KrdsStructuredList

<ComponentApi name="KrdsStructuredList" />

## KrdsStructuredItem

<ComponentApi name="KrdsStructuredItem" />
