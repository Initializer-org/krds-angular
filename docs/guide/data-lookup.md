---
title: 데이터 조회와 재시도
description: 'KRDS Angular에서 조회 상태와 결과를 별도 시그널에 저장합니다. @if로 done 상태의 빈 목록과 요청 오류를 구분하고 실패한 요청을 다시 시도합니다.'
---

# 데이터 조회와 재시도

## 검색 결과가 없을 때와 요청이 실패했을 때를 어떻게 구분하나요? {#empty-or-error}

조회에 성공한 `done` 상태에서만 빈 배열을 결과 없음으로 처리합니다. 요청이 실패하면 `error` 상태로 바꾸고 재시도 버튼을 표시합니다. `signal`에 조회 상태와 결과 배열을 따로 저장합니다. `@if`로 상태별 화면을 나누고 조회가 끝나면 `@for`로 결과를 표시합니다.

여기서는 로컬 예제 데이터 세 건을 조회합니다. `findServices`의 지연은 네트워크 대기를 재현합니다.

1. `발급`을 조회하면 ‘등본 발급’과 ‘여권 재발급’ 두 건이 나옵니다.
2. **오류 재현**을 누르면 기존 목록이 사라집니다. 검색어가 유지된 상태에서 **다시 조회**를 눌러 결과를 복원하세요.
3. `주차`를 조회하면 ‘검색 결과가 없습니다’가 표시됩니다.
4. 검색어를 지우고 **조회**를 누르면 세 건이 두 페이지로 나뉩니다. [두 번째 페이지](/components/pagination)로 이동해 **카드로 보기**를 누르세요. [표](/components/table)와 [구조화된 목록](/components/structured-list)은 같은 결과와 페이지 번호를 사용합니다.
5. `발급`을 다시 조회하면 첫 페이지부터 표시됩니다.

<div class="demo vp-raw"><AngularDemo name="DataLookup" /></div>

## Angular 예제 코드

<<< ../components/demos/DataLookup.ts

## 실제 API에 연결할 때도 재시도할 수 있나요? {#retry-request}

`findServices`를 실제 조회 함수로 교체하고 응답 실패 시 오류를 던지면 같은 동작을 사용합니다. 요청 중에는 [스피너](/components/spinner)를 표시합니다. 결과가 많으면 [표](/components/table)로 보여 주고 검색어가 달라질 때 [페이지 번호](/components/pagination)를 초기화하세요.
