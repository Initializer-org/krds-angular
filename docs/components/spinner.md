# 스피너 Spinner

`krds-spinner`는 부모 영역을 채우며 조회 중임을 화면 낭독기에도 상태 메시지로 알립니다.

## 기본

스피너는 부모 요소의 너비와 높이를 채우고 가운데에 표시됩니다. `role="status"`와 화면낭독기용 "로딩 중" 텍스트가 함께 렌더링됩니다.

<div class="demo vp-raw"><AngularDemo name="spinner/Basic" /></div>

<<< ./demos/spinner/Basic.ts

## 라벨 포함

`label`로 스피너 옆에 안내 문구를 표시합니다.

<div class="demo vp-raw"><AngularDemo name="spinner/WithLabel" /></div>

<<< ./demos/spinner/WithLabel.ts

## 입력 필드 로딩

[폼 그룹](/components/form-group)(`<krds-form-group>`)에 `loading`을 주면 입력 필드와 스피너를 `.form-spinner`로 감싸 스피너를 입력 필드 오른쪽 안에 표시합니다.

<div class="demo vp-raw"><AngularDemo name="spinner/InputLoading" /></div>

<<< ./demos/spinner/InputLoading.ts

## 조회 중과 결과 없음을 어떻게 구분하나요? {#usage-tip}

요청이 진행되는 동안만 스피너를 보여 줍니다. 응답이 비었다면 [표](/components/table) 영역에 ‘검색 결과가 없습니다’를, 요청이 실패했다면 재시도 방법을 표시하세요.

## Angular에서 데이터를 받기 전까지 스피너를 보이려면? {#implementation}

`@if (loading())` 블록에 `krds-spinner`를 배치합니다. 요청이 성공하거나 실패하면 시그널을 끄고 결과나 재시도 버튼을 표시하세요.

[실습에서 확인하기 — 데이터 조회와 재시도](/guide/data-lookup)

## API

## KrdsSpinner

<ComponentApi name="KrdsSpinner" />
