---
title: Angular 설치와 ngModel 폼 예제
description: 'Angular 20·21·22에서 @krds.ui/angular를 설치하고 angular.json에 스타일을 추가하세요. standalone 컴포넌트에서 입력 필드와 버튼을 만들고 ngModel 연결 오류를 해결합니다.'
---

# KRDS Angular 설치와 시작하기

`npm install @krds.ui/angular`로 설치하고 `angular.json`의 `styles`에 `@krds.ui/angular/style.css`를 추가하세요. standalone 컴포넌트의 `imports`에 `KrdsButton`을 넣으면 `button`에 `krdsButton`을 사용할 수 있습니다.

## 설치

::: code-group

```sh [npm]
npm install @krds.ui/angular
```

```sh [pnpm]
pnpm add @krds.ui/angular
```

```sh [yarn]
yarn add @krds.ui/angular
```

:::

## 스타일

`angular.json`의 `styles`에 스타일시트를 추가합니다. KRDS 글꼴(Pretendard GOV)과 아이콘 이미지가 스타일시트 옆에 함께 들어 있어 따로 복사할 자산이 없습니다.

```json
"styles": ["@krds.ui/angular/style.css"]
```

스타일시트는 KRDS 전체 CSS라 압축 전 약 620kB(전송 약 45kB)입니다. `ng new`의 기본 번들 예산(`initial` 경고 500kB)에서 경고가 나오면 `angular.json`의 `budgets`에서 `maximumWarning`을 `1mb`로 올리세요.

## 컴포넌트 import

필요한 컴포넌트·디렉티브를 standalone 컴포넌트의 `imports`에 넣습니다.

```ts
import { Component } from '@angular/core'
import { KrdsButton, KrdsFormGroup, KrdsInput } from '@krds.ui/angular'

@Component({
  selector: 'app-apply-form',
  imports: [KrdsButton, KrdsFormGroup, KrdsInput],
  template: `
    <krds-form-group label="신청인 이름">
      <input krdsInput placeholder="홍길동" />
    </krds-form-group>
    <button krdsButton>신청하기</button>
  `
})
export class ApplyForm {}
```

## ngModel로 입력값이 바뀌지 않을 때 무엇을 확인하나요? {#ng-model}

현재 컴포넌트의 `imports`에 `FormsModule`을 추가하세요. 폼 안에서는 `name`을 지정하고 `[(ngModel)]`을 `krds-form-group` 내부의 실제 `input`에 연결합니다.

[민원 신청서 예제](/guide/application#validate-form)에서 이름을 입력한 뒤 확인 버튼을 눌러 값이 반영되는지 검사할 수 있습니다. [폼 그룹](/components/form-group)은 레이블과 도움말을 연결합니다.

필수 동의가 필요하면 [체크박스의 requiredTrue 예제](/components/checkbox#required-consent)를, 제출 중 입력을 막으려면 [로그인 폼](/guide/login#prevent-duplicate-submit)을 참고하세요.

## 작성 방식

- **기본 요소에 붙이는 디렉티브**: 버튼(`button[krdsButton]`), 링크(`a[krdsLink]`)처럼 기본 요소에 KRDS 클래스만 더하면 되는 것은 디렉티브입니다. `type`, `disabled`, `href` 같은 기본 속성과 동작이 그대로입니다.
- **마크업이 필요한 컴포넌트**: 모달(`<krds-modal>`), 탭(`<krds-tabs>`)처럼 KRDS 마크업을 만들어야 하는 것은 컴포넌트입니다.
- **폼은 기본 입력 요소 그대로**: 텍스트 입력 필드·텍스트 영역은 `krdsInput`, 셀렉트는 `krdsSelect`, 체크박스·라디오·토글 스위치 안의 input은 `krdsControl`로 표시합니다. 감싸는 컴포넌트가 KRDS 마크업과 label·도움말 연결(`aria-describedby`, 오류 상태의 `aria-invalid`)을 맡고, 값과 검증은 기본 요소 그대로라 `[(ngModel)]`, reactive forms, Signal Forms(`[formField]`)가 그대로 동작합니다.
- **아이콘과 버튼 묶음**: 따로 컴포넌트 없이 KRDS 클래스를 그대로 씁니다. `<i class="svg-icon ico-help" aria-hidden="true"></i>`, `<div class="btn-group">`

```html
<krds-form-group label="이메일" hint="이메일 형식이 올바르지 않습니다" state="error">
  <input krdsInput type="email" [formField]="signupForm.email" />
</krds-form-group>

<krds-checkbox description="부가 설명">
  <input type="checkbox" krdsControl [(ngModel)]="agree" />
  개인정보 수집에 동의합니다
</krds-checkbox>
```

## 고대비 모드

KRDS 고대비 모드는 `<html>`의 `data-krds-mode="high-contrast"`로 켭니다. 이 문서 사이트는 상단의 화면 모드 버튼("선명하게 (어두운 배경)")에 연결해 두었습니다.

## 요구사항

- Angular 20·21·22 (`^20.0.0 || ^21.0.0 || ^22.0.0`). Signal Forms(`[formField]`)는 Angular 21부터 있습니다.
- zone.js 없이(zoneless) 동작합니다. zone.js를 쓰는 애플리케이션에서도 그대로 쓸 수 있습니다.

패키지 선택, 폼 연동, 접근성 검증 범위는 [자주 묻는 질문](/guide/faq)에서 확인할 수 있습니다.

[민원 신청서 만들기](/guide/application)에서 입력 검증과 본인확인 수단 선택을 실습하고, [AI로 개발하기](/guide/ai)에서 예제와 API가 포함된 문서를 확인하세요.

## 설치 후 컴포넌트를 찾지 못하면 어떻게 하나요? {#troubleshooting}

`npm ls @angular/core @angular/common @krds.ui/angular`로 Angular 20·21·22 중 같은 버전의 core와 common을 쓰는지 확인하세요. `NG8001`이 뜨면 해당 템플릿의 `imports`에 `KrdsFormGroup`을, `ngModel`을 찾지 못하면 `FormsModule`을 추가하세요.

다른 환경에서 옮겨 왔다면 [프레임워크별 패키지와 문서 범위](/guide/faq#component-coverage)를 먼저 비교하세요.

## 버튼에 스타일이 없거나 다른 CSS와 충돌하면 어떻게 하나요? {#style-conflicts}

실제로 빌드하는 앱의 `angular.json`에서 전역 `styles`에 `@krds.ui/angular/style.css`를 한 번 추가하고 개발 서버를 다시 시작하세요. 버튼에 `krdsButton` 디렉티브를 적용하고 해당 컴포넌트가 `KrdsButton`을 가져오는지도 확인합니다.

개발자 도구에서 [버튼](/components/button)을 선택해 적용된 여백과 색상 규칙을 확인하세요. 전역 초기화 규칙이 덮어쓰면 적용 범위를 좁히고, 필요한 화면 안에서만 디자인 토큰을 조정합니다.

## 서버 렌더링과 브라우저의 첫 화면이 다르면 어떻게 하나요? {#ssr-check}

Angular SSR에서 `window is not defined`가 발생하면 오류 위치가 앱 초기화 코드인지 확인하세요. DOM 크기 측정은 `afterNextRender`에서 실행하고 서버와 브라우저가 처음 그리는 마크업을 맞춥니다. 실제 배포 환경에서 첫 요청과 새로고침을 모두 검사하세요.

## 패키지 정보 {#package-info}

`@krds.ui/angular`는 Initializer Team이 유지보수하는 [KRDS(대한민국 정부 디자인 시스템)](https://www.krds.go.kr/html/site/index.html) 커뮤니티 라이브러리입니다.

GitHub 저장소는 `Initializer-org/krds-angular`입니다. 설치할 npm 패키지는 [`@krds.ui/angular`](https://www.npmjs.com/package/@krds.ui/angular)입니다. [패키지 이름 구분하기](/guide/faq#package-names)

## 실습 예제

- [로그인 폼과 오류 처리](/guide/login)에서 중복 제출을 막고 입력 오류를 표시합니다.
- [데이터 조회와 재시도](/guide/data-lookup)에서 빈 결과와 통신 실패를 구분합니다.
- [다단계 신청서 만들기](/guide/multi-step)에서 이전 단계로 돌아가도 초안을 유지합니다.
