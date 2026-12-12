# 라디오 버튼 Radio button

`krds-radio` 안에 `krdsControl`을 붙인 기본 라디오 입력을 두고 같은 폼 컨트롤에 연결해 한 가지 수단을 선택합니다.

## 기본

`<krds-radio>` 안에 기본 `<input type="radio">`를 `krdsControl`과 함께 넣고, 그 뒤에 레이블 문구를 씁니다. 컴포넌트가 input 바로 뒤에 label을 만들어 input의 id로 연결합니다 (id를 주지 않으면 자동으로 만듭니다). 선택 상태·`name`·`value`·`disabled`는 기본 input 그대로라 `[(ngModel)]`, reactive forms, Signal Forms를 그대로 씁니다. 같은 그룹의 라디오는 같은 `name`과 모델을 쓰고, 선택한 라디오의 `value`가 모델 값이 됩니다.

`description`으로 레이블 아래에 부가 설명을 넣습니다. 묶음은 `krdsCheckArea`로 감싸 가로로 배치하고, `column`을 주면 세로로 배치합니다. 한 질문에 대한 라디오 묶음은 `<fieldset krdsCheckArea>`와 `<legend>`로 묶어 화면낭독기에 질문을 알립니다 (KRDS 스타일에서 `legend`는 화면에 보이지 않습니다).

<div class="demo vp-raw"><AngularDemo name="radio/Basic" /></div>

<<< ./demos/radio/Basic.ts

## 인증 수단을 바꿔도 이전 선택이 남는 이유는 무엇인가요? {#usage-tip}

하나의 그룹에 같은 이름을 주고 각 항목에는 다른 값을 지정하세요. 여러 수단을 동시에 선택하도록 허용한다면 [체크박스](/components/checkbox)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## Angular에서 라디오 그룹을 템플릿 기반 폼으로 제출하려면? {#implementation}

`FormsModule`을 가져오고 각 `input krdsControl`에 같은 `name`과 `[(ngModel)]`을 지정합니다. `value`만 항목마다 다르게 설정합니다.

[실습에서 확인하기 — 인증 수단 변경과 확인 결과 초기화](/guide/login)

## API

## KrdsRadio

`KrdsRadio`는 `KrdsCheckbox`와 같은 컴포넌트입니다 (마크업이 같아 선택자 `krds-radio`를 함께 씁니다).

<ComponentApi name="KrdsCheckbox" />

## KrdsCheckArea

<ComponentApi name="KrdsCheckArea" />

## KrdsControl

<ComponentApi name="KrdsControl" />
