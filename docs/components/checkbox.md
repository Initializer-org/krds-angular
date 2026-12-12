# 체크박스 Checkbox

`krds-checkbox` 안에 `krdsControl`을 붙인 체크박스 입력을 넣어 각 약관의 선택 상태를 폼에 연결합니다.

## 기본

`<krds-checkbox>` 안에 기본 `<input type="checkbox">`를 `krdsControl`과 함께 넣고, 그 뒤에 레이블 문구를 씁니다. 컴포넌트가 input 바로 뒤에 label을 만들어 input의 id로 연결합니다 (id를 주지 않으면 자동으로 만듭니다). 선택 상태와 `disabled`는 기본 input 그대로라 `[(ngModel)]`로 `boolean` 값을 연결하고, reactive forms(`formControlName`)와 Signal Forms도 그대로 씁니다.

`description`으로 레이블 아래에 부가 설명을 넣습니다. 묶음은 `krdsCheckArea`로 감싸 가로로 배치하고, `column`을 주면 세로로 배치합니다. 한 질문에 대한 체크박스 여러 개는 `<fieldset krdsCheckArea>`와 `<legend>`로 묶습니다.

<div class="demo vp-raw"><AngularDemo name="checkbox/Basic" /></div>

<<< ./demos/checkbox/Basic.ts

## 사이즈

<div class="demo vp-raw"><AngularDemo name="checkbox/Sizes" /></div>

<<< ./demos/checkbox/Sizes.ts

## Chip

`chip`을 주면 칩 모양으로 표시됩니다. 칩 스타일에서는 `description`을 표시하지 않습니다.

<div class="demo vp-raw"><AngularDemo name="checkbox/Chip" /></div>

<<< ./demos/checkbox/Chip.ts

## 동의 항목을 하나만 선택하게 하려면 어떻게 하나요? {#usage-tip}

여러 약관에 각각 동의할 때는 체크박스를 사용합니다. ‘동의함’과 ‘동의하지 않음’ 중 하나만 선택해야 하면 [라디오 버튼](/components/radio)으로 묶으세요.

## Angular에서 필수 동의만 검증하려면? {#implementation}

필수 항목의 `input krdsControl`에 `formControlName`을 연결하고 해당 컨트롤에 `Validators.requiredTrue`를 설정합니다. 선택 약관에는 이 검증을 적용하지 않습니다.

[실습에서 확인하기 — 필수 동의 검사와 이전 단계 복귀](/guide/multi-step)

## API

## KrdsCheckbox

<ComponentApi name="KrdsCheckbox" />

## KrdsCheckArea

<ComponentApi name="KrdsCheckArea" />

## KrdsControl

<ComponentApi name="KrdsControl" />
