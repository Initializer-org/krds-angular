# 링크 Link

기본 앵커에 `krdsLink`를 붙여 이동 경로와 새 창 동작을 `href`, `target`, `rel`로 지정합니다.

## 기본

기본 `<a>`에 `krdsLink`를 붙입니다. `href`, `target`, `rel`, `title`은 기본 속성 그대로 씁니다. 새 창으로 열리는 링크는 `title="새 창 열림"`으로 그 사실을 알립니다.

<div class="demo vp-raw"><AngularDemo name="link/Basic" /></div>

<<< ./demos/link/Basic.ts

## 모든 링크 변형

<div class="demo vp-raw"><AngularDemo name="link/Variations" /></div>

<<< ./demos/link/Variations.ts

## 새 창 링크

`krdsExternal`을 붙이면 `target="_blank"`, `rel="noopener noreferrer"`, `title="새 창 열림"`이 함께 붙습니다. 조건에 따라 끄려면 `[krdsExternal]="false"`로 둡니다.

<div class="demo vp-raw"><AngularDemo name="link/External" /></div>

<<< ./demos/link/External.ts

## 다운로드와 화면 전환에도 버튼을 써야 하나요? {#usage-tip}

파일이나 페이지의 주소가 있다면 링크를 사용하고 목적지를 문구에 포함합니다. 저장 요청이나 대화 상자 열기처럼 현재 화면에서 실행할 동작에는 [버튼](/components/button)을 사용합니다.

## Angular에서 새 창 링크의 동작을 통일하려면? {#implementation}

외부 주소를 쓰는 앵커에 `krdsExternal`을 적용합니다. `krdsLink`는 링크 스타일을, `krdsExternal`은 새 창 동작을 담당합니다.

## API

## KrdsLink

<ComponentApi name="KrdsLink" />

## KrdsExternalLink

<ComponentApi name="KrdsExternalLink" />
