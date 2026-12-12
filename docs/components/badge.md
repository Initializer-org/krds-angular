# 배지 Badge

상태 문구가 있는 요소에 `krdsBadge`를 붙이고 `color`와 `size`로 중요도와 크기를 조절합니다.

## 기본

기본 요소(보통 `<span>`)에 `krdsBadge`를 붙입니다. 속성을 지정하지 않으면 `type="outline"`, `color="primary"`, `size="large"`로 표시됩니다.

<div class="demo vp-raw"><AngularDemo name="badge/Basic" /></div>

<<< ./demos/badge/Basic.ts

## 기본 전체

`type`(`outline`, `bg`, `bg-light`)과 `color`의 조합입니다. 행마다 `size`를 `large`, `medium`, `small`로 달리했습니다.

<div class="demo vp-raw"><AngularDemo name="badge/All" /></div>

<<< ./demos/badge/All.ts

## 넘버 배지

숫자를 보여 줄 때는 `number`를 붙입니다.

<div class="demo vp-raw"><AngularDemo name="badge/NumberBadge" /></div>

<<< ./demos/badge/NumberBadge.ts

## 처리 상태를 색만으로 구분해도 되나요? {#usage-tip}

색이 보이지 않아도 구분되도록 ‘접수’, ‘검토 중’, ‘반려’를 글자로 적으세요. [표](/components/table)에서는 상태 열에 배치하면 여러 건을 비교하기 쉽습니다.

## Angular에서 같은 배지의 색상만 바꾸려면? {#implementation}

`krdsBadge`를 붙인 요소의 `[color]`에 상태별 값을 바인딩합니다. 처리 결과를 갱신할 때 요소 안의 문구도 같은 상태에서 가져옵니다.

## API

## KrdsBadge

<ComponentApi name="KrdsBadge" />
