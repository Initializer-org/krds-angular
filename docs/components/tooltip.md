# 툴팁 Tooltip

`krds-tooltip`의 `content`에 설명을 적고 `type`으로 설명을 여는 버튼의 형태를 정합니다.

## 기본

`content`로 설명을 주고, 버튼 글자는 요소 안에 넣습니다. `type`으로 트리거 버튼 모양(`default`, `icon`, `button`)을 정합니다. 버튼에 마우스를 올리거나 초점을 주면 툴팁이 버튼 옆에 표시되고, 마우스나 초점이 떠나거나 Esc 키, 창 스크롤, 화면 크기 변경으로 닫힙니다. 버튼이 화면 오른쪽 절반에 있으면 왼쪽에, 아니면 오른쪽에 표시하고, 768px 이하 화면에서는 버튼 위나 아래에 표시합니다.

버튼의 접근 가능한 이름은 버튼 글자와 설명을 합친 것(`aria-labelledby`)이라, 아이콘만 있는 버튼도 설명으로 이름을 얻습니다.

<div class="demo vp-raw"><AngularDemo name="tooltip/Basic" /></div>

<<< ./demos/tooltip/Basic.ts

## 세로 배치 (vertical)

`vertical`을 지정하면 툴팁이 버튼 위나 아래에 표시됩니다.

<div class="demo vp-raw"><AngularDemo name="tooltip/Vertical" /></div>

<<< ./demos/tooltip/Vertical.ts

## 박스형 (box)

`box`를 지정하면 여러 줄 설명에 맞는 박스형 툴팁이 버튼 위나 아래에 표시됩니다.

<div class="demo vp-raw"><AngularDemo name="tooltip/Box" /></div>

<<< ./demos/tooltip/Box.ts

## 툴팁 안에 자세히 보기 링크를 넣어도 되나요? {#usage-tip}

툴팁에는 짧은 설명만 두세요. 링크나 버튼을 눌러야 한다면 사용자가 안쪽으로 초점을 옮길 수 있는 [상황별 도움말](/components/contextual-help)을 사용합니다.

## Angular에서 동적으로 설명을 바꾸려면? {#implementation}

`krds-tooltip`의 `[content]`에 현재 선택에 맞는 문자열을 바인딩합니다. 버튼의 이름은 요소 안에 유지해 설명이 닫혀 있어도 읽히게 합니다.

## API

## KrdsTooltip

<ComponentApi name="KrdsTooltip" />
