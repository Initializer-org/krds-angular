# 토글 스위치 Toggle switch

`krds-toggle-switch`에 `krdsControl`을 적용한 체크박스를 넣어 설정의 켜짐 상태를 폼과 연결합니다.

## 기본

`<krds-toggle-switch>` 안에 기본 `<input type="checkbox">`를 `krdsControl`과 함께 넣고, 그 뒤에 스위치 이름을 씁니다. 컴포넌트가 input 바로 뒤에 스위치 모양 label을 만들어 연결합니다. 켜짐 상태와 `disabled`는 기본 input 그대로라 `[(ngModel)]`로 `boolean` 값을 연결하고, reactive forms와 Signal Forms도 그대로 씁니다.

<div class="demo vp-raw"><AngularDemo name="toggle-switch/Basic" /></div>

<<< ./demos/toggle-switch/Basic.ts

## 크기

<div class="demo vp-raw"><AngularDemo name="toggle-switch/Sizes" /></div>

<<< ./demos/toggle-switch/Sizes.ts

## 스위치를 바꾸면 바로 저장해야 하나요? {#usage-tip}

즉시 적용되는 설정에 사용하고 저장 요청이 실패하면 원래 값으로 복구한 뒤 이유를 알려 주세요. 제출할 때 한꺼번에 반영하는 항목에는 [체크박스](/components/checkbox)가 어울립니다.

## Angular에서 스위치와 폼 값을 동기화하려면? {#implementation}

`krds-toggle-switch` 안의 `input type="checkbox" krdsControl`에 `[(ngModel)]`을 연결합니다. 폼 안에서는 입력에 고유한 `name`도 지정하세요.

## API

## KrdsToggleSwitch

<ComponentApi name="KrdsToggleSwitch" />

## KrdsControl

<ComponentApi name="KrdsControl" />
