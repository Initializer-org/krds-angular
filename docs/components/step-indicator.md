# 단계 표시기 Step indicator

순서 목록에 `krdsStepIndicator`를 붙이고 `[current]`로 현재 위치를 지정해 각 `krdsStep`의 진행 상태를 표시합니다.

## 기본

`<ol krdsStepIndicator>` 안에 단계마다 `<li krdsStep>`을 넣고, 단계 번호는 `step`, 단계 제목은 내용으로 씁니다. `current`에 현재 단계의 위치(0부터)를 주면 그보다 앞의 단계는 완료(`done`), 뒤의 단계는 대기(`pending`)로 표시하고, 현재 단계에는 화면낭독기용 "현재단계"를 붙입니다. 단계를 `@if`·`@for`로 넣고 빼도 실제 순서대로 표시합니다.

단계 표시기는 진행 상태만 보여 주므로 단계를 눌러 이동하지 않습니다. 이전·다음 버튼 등에서 `current`를 바꿔 단계를 옮깁니다.

<div class="demo vp-raw"><AngularDemo name="step-indicator/Basic" /></div>

<<< ./demos/step-indicator/Basic.ts

## 상태 지정

`krdsStep`의 `status`로 단계의 상태를 직접 정합니다. `status`는 `current`로 정한 상태보다 우선합니다.

<div class="demo vp-raw"><AngularDemo name="step-indicator/ForcedStatus" /></div>

<<< ./demos/step-indicator/ForcedStatus.ts

## 페이지 타이틀과 함께

<div class="demo vp-raw"><AngularDemo name="step-indicator/WithPageTitle" /></div>

<<< ./demos/step-indicator/WithPageTitle.ts

## 입력 오류가 있어도 다음 단계로 옮겨야 하나요? {#usage-tip}

현재 단계에서 오류를 고칠 수 있게 하고 검증에 성공한 뒤에만 진행 위치를 바꾸세요. 처리 중에는 [스피너](/components/spinner)로 대기 상태를 알려 줍니다.

## Angular에서 단계를 조건부로 숨길 때 현재 위치를 어떻게 맞추나요? {#implementation}

실제로 표시할 단계 배열을 먼저 만들고 그 배열에서 현재 항목의 인덱스를 찾습니다. 이 값을 `[current]`에 연결하고 같은 배열을 `@for`로 반복합니다.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## KrdsStepIndicator

<ComponentApi name="KrdsStepIndicator" />

## KrdsStep

<ComponentApi name="KrdsStep" />
