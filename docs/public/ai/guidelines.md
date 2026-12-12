# KRDS Angular 개발 지침

- Initializer Team의 커뮤니티 패키지 [`@krds.ui/angular`](https://www.npmjs.com/package/@krds.ui/angular)를 사용한다. 설치 명령은 `npm install @krds.ui/angular`이다. `angular.json`의 `styles`에 `@krds.ui/angular/style.css`를 추가한다.
- standalone 컴포넌트의 `imports`에 템플릿에서 쓰는 컴포넌트와 디렉티브를 추가한다. 기본 버튼에는 `krdsButton`, 입력란에는 `krdsInput`을 붙인다.
- `[(ngModel)]`에는 `FormsModule`을 가져오고 폼 안의 입력에 `name`을 지정한다. `krds-radio` 안의 기본 라디오에는 `krdsControl`을 붙인다.
- `krds-form-group`의 `label`과 `hint`로 입력 목적과 검증 결과를 설명한다. `krds-modal`은 `[(open)]`으로 상태를 연결한다.
- 입력에는 보이는 이름을 제공하고 키보드로 이동, 선택, 오류 수정이 가능한지 확인한다.
- 문서의 예제와 설치된 버전의 타입을 대조한다. 다른 프레임워크의 속성을 추측해서 추가하지 않는다.

[문서 목차](https://angular.krds.initializer.org/llms.txt) · [예제와 API](https://angular.krds.initializer.org/llms-full.txt) · [민원 신청서](https://angular.krds.initializer.org/guide/application)
