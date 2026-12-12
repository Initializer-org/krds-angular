---
title: 다단계 신청서 만들기
description: 'KRDS Angular 다단계 신청서에서 상위 컴포넌트의 signal로 입력값을 유지합니다. krdsStepIndicator의 current와 @if에 0부터 시작하는 단계 번호를 사용합니다.'
---

# 다단계 신청서 만들기

## 이전 단계로 돌아가도 입력값을 유지하려면? {#preserve-input}

입력란을 `@if`로 전환해도 상위 컴포넌트의 `signal`에 값이 남습니다. `krdsStepIndicator`의 `[current]`에는 0부터 시작하는 단계 번호를 전달합니다.

[민원 신청서](/guide/application)의 입력 검증을 단계별 화면으로 확장합니다. 실제 신청이나 전송은 이루어지지 않습니다.

1. 빈 상태에서 **다음**을 누르면 입력 단계에 머뭅니다.
2. 발급 용도에 `기관 제출`을 입력하고 [수령 방법](/components/select)을 **방문**으로 바꾸세요. **다음**을 눌러 필수 동의 안내를 확인하세요.
3. [실습 약관 동의](/components/checkbox)를 체크한 뒤 **다음**을 누르세요. **이전**으로 돌아오면 용도, 수령 방법, 동의 상태가 유지됩니다.
4. 용도를 수정하고 **다음**과 **신청 확인**을 누르세요. 완료 후 **다시 시작**을 누르면 용도와 동의가 초기화되고 수령 방법이 온라인으로 돌아옵니다.

<div class="demo vp-raw"><AngularDemo name="MultiStep" /></div>

## Angular 예제 코드

<<< ../components/demos/MultiStep.ts

## 서버 저장에 실패해도 완료 단계를 보여 주나요? {#save-failure}

실제 신청에서는 서버가 접수를 확인한 뒤에만 [단계 표시기](/components/step-indicator)를 완료로 바꿉니다. 실패하면 확인 단계에 머물고 [입력 내용](/components/input)을 유지하세요. [데이터 조회 예제](/guide/data-lookup)처럼 대기와 오류를 구분하면 재시도할 수 있습니다.
