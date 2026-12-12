# 텍스트 목록 Text list

`ul` 또는 `ol`에 `krdsTextList`를 붙이고 `variant`로 글머리표나 번호 스타일을 정합니다.

## 기본 (대시)

기본 `<ul>`·`<ol>`에 `krdsTextList`를 붙이고, `variant`로 글머리 스타일(`dash` 기본, `hollow`, `decimal`, `ordered`)을 정합니다. 항목(`<li>`) 안에 `krdsTextList` 목록을 넣어 3단계까지 중첩합니다.

<div class="demo vp-raw"><AngularDemo name="text-list/Basic" /></div>

<<< ./demos/text-list/Basic.ts

## 순서 있는 목록

`variant="ordered"`는 번호를 자동으로 붙이지 않으므로 항목마다 `<span class="num">`으로 번호를 직접 씁니다.

<div class="demo vp-raw"><AngularDemo name="text-list/Ordered" /></div>

<<< ./demos/text-list/Ordered.ts

## 준비물과 신청 절차는 같은 목록으로 쓰나요? {#usage-tip}

순서가 없는 준비물은 글머리표로, 순서대로 따라야 하는 절차는 번호로 표시합니다. 사용자가 지금 어느 절차에 있는지도 보여 줘야 하면 [단계 표시기](/components/step-indicator)를 사용하세요.

## Angular에서 순서와 글머리 스타일을 함께 지정하려면? {#implementation}

순서가 중요한 내용은 `ol krdsTextList`로 작성하고 `variant="ordered"`로 번호를 표시합니다. 순서 없는 항목은 `ul`로 구분하세요.

## API

## KrdsTextList

<ComponentApi name="KrdsTextList" />
