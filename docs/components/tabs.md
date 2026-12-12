# 탭 Tab

`krds-tabs`의 탭 ID를 `krdsTabPanel`에 지정하면 선택한 탭의 Angular 템플릿이 표시됩니다.

## 기본

`tabs`로 탭 목록을 주고, 각 패널 내용은 탭 `id`와 같은 값을 준 `<ng-template krdsTabPanel="탭 id">`에 넣습니다. 처음에는 비활성화되지 않은 첫 번째 탭이 선택되고, 선택된 탭에는 화면낭독기용 "선택됨" 텍스트(`selectedText`)가 붙습니다. 좌우 방향키(←·→)로 탭 버튼 사이에서 초점을 옮길 수 있습니다. 방향키는 비활성 탭을 건너뛰고 끝에서 처음으로 돌아가며, Home·End는 첫·마지막 탭으로 갑니다.

<div class="demo vp-raw"><AngularDemo name="tabs/Basic" /></div>

<<< ./demos/tabs/Basic.ts

## 버튼형

`variant="fill"`은 버튼 모양의 탭입니다.

<div class="demo vp-raw"><AngularDemo name="tabs/Fill" /></div>

<<< ./demos/tabs/Fill.ts

## 풀사이즈

`full`을 주면 탭이 전체 폭을 나눠 가집니다.

<div class="demo vp-raw"><AngularDemo name="tabs/Full" /></div>

<<< ./demos/tabs/Full.ts

## 비활성화

항목에 `disabled: true`를 주면 해당 탭을 선택할 수 없습니다.

<div class="demo vp-raw"><AngularDemo name="tabs/Disabled" /></div>

<<< ./demos/tabs/Disabled.ts

## 외부 제어

`[(selected)]`로 선택된 탭의 `id`를 주고받습니다. 탭이 바뀔 때만 알고 싶으면 `(selectedChange)`를 씁니다.

<div class="demo vp-raw"><AngularDemo name="tabs/Controlled" /></div>

<<< ./demos/tabs/Controlled.ts

## 탭을 선택했는데 내용이 비어 있는 이유는 무엇인가요? {#usage-tip}

선택한 탭에 대응하는 패널이 실제로 렌더링되는지, 식별자가 정확히 일치하는지 확인하세요. 여러 내용을 동시에 펼쳐 보려면 [아코디언](/components/accordion)을 사용합니다.

## Angular에서 탭 패널이 렌더링되지 않으면 무엇을 확인하나요? {#implementation}

탭 항목의 `id`와 `ng-template`의 `krdsTabPanel` 값이 같은지 확인합니다. standalone 컴포넌트의 `imports`에 패널 디렉티브도 포함하세요.

## API

## KrdsTabs

<ComponentApi name="KrdsTabs" />

## KrdsTabPanel

<ComponentApi name="KrdsTabPanel" />
