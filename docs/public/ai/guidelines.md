# KRDS Angular 개발 지침

- Initializer Team의 커뮤니티 패키지 [`@krds.ui/angular`](https://www.npmjs.com/package/@krds.ui/angular)를 사용한다. 설치 명령은 `npm install @krds.ui/angular`이다. `angular.json`의 `styles`에 `@krds.ui/angular/style.css`를 추가한다.
- standalone 컴포넌트의 `imports`에 템플릿에서 쓰는 컴포넌트와 디렉티브를 추가한다. 기본 버튼에는 `krdsButton`, 입력란에는 `krdsInput`을 붙인다.
- `[(ngModel)]`에는 `FormsModule`을 가져오고 폼 안의 입력에 `name`을 지정한다. `krds-radio` 안의 기본 라디오에는 `krdsControl`을 붙인다.
- `krds-form-group`의 `label`과 `hint`로 입력 목적과 검증 결과를 설명한다. `krds-modal`은 `[(open)]`으로 상태를 연결한다.
- 입력에는 보이는 이름을 제공하고 키보드로 이동, 선택, 오류 수정이 가능한지 확인한다.
- 문서의 예제와 설치된 버전의 타입을 대조한다. 다른 프레임워크의 속성을 추측해서 추가하지 않는다.

[문서 목차](https://angular.krds.initializer.org/llms.txt) · [예제와 API](https://angular.krds.initializer.org/llms-full.txt) · [민원 신청서](https://angular.krds.initializer.org/guide/application)

## 입력과 상태 연결

- [KrdsFormGroup.label](https://angular.krds.initializer.org/components/form-group?tab=api#api-krds-form-group-input-label)에 보이는 이름을 지정한다. [hint](https://angular.krds.initializer.org/components/form-group?tab=api#api-krds-form-group-input-hint)에 수정 방법을 쓰고 실패 시 `state="error"`를 지정한다. 값과 검증 규칙은 내부의 기본 입력 요소에 연결한다.
- `ngModel`을 인식하지 못하면 현재 템플릿을 소유한 컴포넌트의 `imports`에 `FormsModule`이 있는지 확인한다. Reactive Forms는 `ReactiveFormsModule`과 `formControl`을 사용한다. 같은 입력에 두 방식을 섞지 않는다.
- [KrdsModal.open](https://angular.krds.initializer.org/components/modal?tab=api#api-krds-modal-input-open)에 쓰기 가능한 시그널을 두 방향으로 연결할 때는 `[(open)]="open"`을 쓴다. 버튼에서는 `open.set(true)`로 열고, 닫은 뒤 초점이 돌아오는지 검사한다.
- 제출 중 `pending()`이 참이면 재요청을 막고 `finally`에서 해제한다. [로그인 예제](https://angular.krds.initializer.org/guide/login#prevent-duplicate-submit)를 참고한다.

## 서버 렌더링과 설치 문제 확인

`npm ls @angular/core @angular/common @krds.ui/angular`로 설치 버전을 확인한다. 서버에서도 실행되는 초기화 코드에서 `window`를 직접 읽지 않는다. 앱에서 DOM 크기를 재는 작업은 `afterNextRender`에서 실행한다. 스타일은 앱의 전역 `styles`에 한 번 추가한다. [설치 문제 해결](https://angular.krds.initializer.org/guide/getting-started#troubleshooting)과 [폼 그룹 원문](https://angular.krds.initializer.org/ai/components/form-group.md)을 근거로 답변에 사용한 속성의 주소를 남긴다.

## 검증 가능한 폼과 모달 예제

첫 예제는 이름과 인증 수단 입력을 검증한다. 두 번째 예제는 버튼과 모달이 같은 시그널을 공유한다. 각 예제를 별도 컴포넌트 파일에 둔다.
