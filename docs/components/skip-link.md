# 건너뛰기 링크 Skip link

페이지 첫 요소에 `krdsSkipLink`를 붙이고 내부 링크의 `href`에 본문 ID를 지정해 반복 탐색을 줄입니다.

## 기본

페이지 최상단의 요소에 `krdsSkipLink`를 붙이고, 그 안에 기본 `<a>`로 링크를 넣습니다. `href`는 같은 페이지 대상의 `#id`로 씁니다. KRDS CSS가 `#krds-skip-link`로 스타일을 주므로 디렉티브는 이 `id`만 붙입니다. 링크는 포커스를 받기 전까지 화면에서 숨겨져 있다가, 포커스를 받으면 화면 맨 위에 고정되어 표시되므로 예제를 별도 화면(iframe)에 띄웁니다. 미리보기 안으로 Tab 키를 눌러 포커스를 옮겨 확인하세요.

<DemoFrame src="/frame/skip-link/basic" title="건너뛰기 링크 기본 예제" :height="340" />

<<< ./demos/skip-link/Basic.ts

## 여러 링크

여러 링크는 하나의 묶음(`#krds-skip-link`) 안에 `<a>`를 이어서 넣습니다. 묶음을 여러 개 두면 `id`가 중복되므로 한 페이지에 하나만 둡니다.

<DemoFrame src="/frame/skip-link/multiple-links" title="건너뛰기 링크 여러 링크 예제" :height="240" />

<<< ./demos/skip-link/MultipleLinks.ts

## 건너뛰기 링크를 눌러도 본문으로 가지 않으면 어떻게 하나요? {#usage-tip}

대상 ID가 실제 본문에 한 번만 있는지 확인하세요. 링크를 [헤더](/components/header) 앞에 두고 Tab과 Enter 키로 실행한 뒤 다음 초점이 본문에 오는지 점검합니다.

## Angular에서 본문이 라우트마다 달라지면 어떻게 연결하나요? {#implementation}

`krdsSkipLink` 안에 `href="#content"`를 사용하고 `router-outlet`을 감싸는 공통 본문에 `id="content"`를 지정합니다.

## API

## KrdsSkipLink

<ComponentApi name="KrdsSkipLink" />
