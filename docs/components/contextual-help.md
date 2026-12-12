# 맥락적 도움말 Contextual help

`krds-contextual-help`에 `heading`을 지정하고 내용으로 풀이와 참고 링크를 전달해 필드별 도움말을 만듭니다.

## 기본

`heading`으로 도움말 제목을 주고, 설명과 링크는 요소 안에 넣습니다. 아이콘 버튼을 누르면 도움말이 열리고 그 안의 첫 번째 링크나 버튼으로 포커스가 이동합니다. 닫기 버튼, Esc 키, 바깥 클릭, 아이콘 버튼을 다시 누르는 것으로 닫고, 닫기 버튼과 Esc 키로 닫으면 포커스가 아이콘 버튼으로 돌아옵니다. 도움말은 제목으로 이름 붙인 대화 상자(`role="dialog"`)라 화면낭독기가 제목과 함께 읽고, 아이콘 버튼은 `aria-expanded`로 열림 상태를 알립니다. 도움말 하나를 열면 열려 있던 다른 도움말은 닫힙니다.

<div class="demo vp-raw"><AngularDemo name="contextual-help/Basic" /></div>

<<< ./demos/contextual-help/Basic.ts

## 위치

`position`으로 도움말이 열리는 위치를 지정합니다. 기본값은 `top left`입니다. 768px 이하 화면에서는 도움말을 화면 폭에 맞춰 펼칩니다.

<div class="demo vp-raw"><AngularDemo name="contextual-help/Positions" /></div>

<<< ./demos/contextual-help/Positions.ts

## 도움말 아이콘

`helpIcon`을 지정하면 정보 아이콘 대신 도움(물음표) 아이콘을 표시합니다.

<div class="demo vp-raw"><AngularDemo name="contextual-help/HelpIcon" /></div>

<<< ./demos/contextual-help/HelpIcon.ts

## 입력 조건은 도움말 안에만 넣어도 되나요? {#usage-tip}

필수 형식과 제한은 [입력 필드](/components/input) 근처에 항상 보여 주세요. 용어의 뜻이나 제출 기관을 찾는 방법처럼 필요한 사람만 읽을 내용은 도움말에 넣습니다.

## Angular에서 도움말 안에 이동 링크를 넣으려면? {#implementation}

`krds-contextual-help`에 `heading`을 주고 내부에 실제 `href`가 있는 앵커를 넣습니다. 열었을 때 첫 번째 링크에 초점이 가는지 확인하세요.

## API

## KrdsContextualHelp

<ComponentApi name="KrdsContextualHelp" />
