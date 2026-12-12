# 버튼 Button

기본 버튼에 `krdsButton`을 붙이면 폼 제출 동작을 유지하면서 `variant`로 주요 행동을 강조할 수 있습니다.

## 계층

기본 `<button>`에 `krdsButton`을 붙입니다. `type`, `disabled`, 폼 제출은 기본 버튼 그대로 동작합니다. `variant`로 버튼의 중요도를 표현하고, 화면의 주요 행동에는 `primary`를 한 번만 사용합니다.

<div class="demo vp-raw"><AngularDemo name="button/Hierarchy" /></div>

<<< ./demos/button/Hierarchy.ts

## 사이즈

<div class="demo vp-raw"><AngularDemo name="button/Sizes" /></div>

<<< ./demos/button/Sizes.ts

## 아이콘 버튼

텍스트 앞이나 뒤에 아이콘을 둘 수 있습니다. 아이콘 크기는 버튼 크기에 맞춰집니다.

<div class="demo vp-raw"><AngularDemo name="button/WithIcon" /></div>

<<< ./demos/button/WithIcon.ts

## 텍스트 버튼

<div class="demo vp-raw"><AngularDemo name="button/Text" /></div>

<<< ./demos/button/Text.ts

## 아이콘만 있는 버튼

보이는 텍스트가 없으므로 `sr-only` 텍스트로 버튼 이름을 반드시 제공합니다.

<div class="demo vp-raw"><AngularDemo name="button/IconOnly" /></div>

<<< ./demos/button/IconOnly.ts

## 버튼 묶음

여러 버튼을 나란히 둘 때는 KRDS 클래스 `btn-group`으로 감쌉니다. 따로 컴포넌트가 없습니다.

```html
<div class="btn-group">
  <button krdsButton variant="secondary">취소</button>
  <button krdsButton>확인</button>
</div>
```

## 폼에서 취소를 눌렀는데 왜 제출되나요? {#usage-tip}

폼 안에서 제출 외의 동작에는 `type="button"`을 명시하고 제출용 버튼에는 `type="submit"`을 지정하세요. 다른 페이지로 이동할 때는 [링크](/components/link)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## Angular 폼에서 조회와 제출을 함께 쓰려면? {#implementation}

조회 버튼은 `type="button"`과 `(click)`을 사용합니다. 제출 버튼에는 `type="submit"`을 주고 폼의 `(ngSubmit)`에서 처리하세요.

[실습에서 확인하기 — 로그인 상태와 오류 처리](/guide/login)

## API

## KrdsButton

<ComponentApi name="KrdsButton" />
