# 셀렉트 Select

기본 선택 요소에 `krdsSelect`를 붙여 옵션과 `required`, `disabled`를 HTML 속성으로 관리합니다.

## 기본

기본 `<select>`에 `krdsSelect`를 붙입니다. 옵션·선택 값·`disabled`·`required`는 기본 요소 그대로라 `<option>`을 직접 넣고 `[(ngModel)]`, reactive forms, Signal Forms로 값을 연결합니다. 선택 전 안내 문구는 `<option value="" disabled>선택</option>`으로 넣습니다.

[폼 그룹](/components/form-group)(`<krds-form-group>`) 안에 넣으면 `label`이 셀렉트에 연결되고, `hint`는 `aria-describedby`로 연결됩니다.

<div class="demo vp-raw"><AngularDemo name="select/Basic" /></div>

<<< ./demos/select/Basic.ts

## 사이즈

`size`로 크기를 정합니다.

<div class="demo vp-raw"><AngularDemo name="select/Sizes" /></div>

<<< ./demos/select/Sizes.ts

## 정렬 스타일

`sort`를 주면 목록의 정렬 기준처럼 보이는, 레이블 없이 쓰는 셀렉트가 됩니다. 보이는 레이블이 없으므로 `aria-label`로 이름을 줍니다.

<div class="demo vp-raw"><AngularDemo name="select/Sort" /></div>

<<< ./demos/select/Sort.ts

## 에러 상태

폼 그룹의 `state="error"`는 셀렉트에 오류 테두리와 `aria-invalid="true"`를 붙이고, `hint`를 오류 문구로 표시합니다. 폼 그룹 없이 테두리만 바꾸려면 셀렉트의 `state`를 씁니다 (이때 `aria-invalid`는 직접 붙입니다).

<div class="demo vp-raw"><AngularDemo name="select/Error" /></div>

<<< ./demos/select/Error.ts

## 선택지가 두세 개뿐이어도 목록을 펼쳐야 하나요? {#usage-tip}

옵션이 적고 비교가 중요하다면 [라디오 버튼](/components/radio)으로 모두 표시합니다. 지역 목록처럼 항목이 많아 공간을 차지할 때 선택 상자를 씁니다.

## Angular에서 옵션을 동적으로 만들려면? {#implementation}

`select krdsSelect` 안에서 `@for`로 옵션을 반복하고 `track`에 고유 코드를 사용합니다. 각 `option`의 `[value]`에 제출할 코드를 연결합니다.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## KrdsSelect

<ComponentApi name="KrdsSelect" />
