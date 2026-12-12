# 화면 크기 조정 Resize

`krds-resize`는 사용자가 고른 배율을 `document.body.style.zoom`에 적용해 화면 크기를 변경합니다.

## 기본

크기를 고르면 `document.body.style.zoom`을 0.9~1.5배로 바꿔 화면 전체를 확대·축소하므로 예제를 별도 화면(iframe)에 띄웁니다. 고르면 목록을 닫고 초점을 버튼으로 돌려준 뒤 `(closed)`를 보냅니다. 초기화 버튼은 보통(1배)으로 되돌립니다. 현재 크기는 `aria-pressed`로 알리고, 목록은 Esc 키·바깥 클릭·초점 이탈로 닫힙니다.

<DemoFrame src="/frame/resize/basic" title="화면 크기 조정 기본 예제" :height="480" />

<<< ./demos/resize/Basic.ts

## 양방향 바인딩

`[(scale)]`로 고른 크기(`sm` 작게 · `md` 보통 · `lg` 조금 크게 · `xlg` 크게 · `xxlg` 가장 크게)를 주고받습니다. 처음 값을 주면 그 크기로 시작하고, 고른 값을 저장해 두었다가 다음 방문 때 다시 넘기면 사용자가 고른 크기를 유지할 수 있습니다. 값을 주지 않으면 사용자가 고르기 전까지 화면을 바꾸지 않고 '보통'으로 표시합니다.

<DemoFrame src="/frame/resize/scale" title="화면 크기 조정 양방향 바인딩 예제" :height="480" />

<<< ./demos/resize/Scale.ts

## 화면을 확대했을 때 무엇을 확인해야 하나요? {#usage-tip}

최대 크기에서 [헤더](/components/header)의 메뉴가 잘리거나 하단 버튼이 본문을 가리지 않는지 확인합니다. 키보드로 기본 크기 복원도 가능해야 합니다.

## Angular에서 크기 메뉴가 닫힌 뒤 작업을 실행하려면? {#implementation}

`krds-resize`의 `(closed)`에 함수를 연결합니다. 선택 후 목록이 닫히고 초점이 버튼에 돌아온 시점에 후속 작업을 실행할 수 있습니다.

## API

## KrdsResize

<ComponentApi name="KrdsResize" />
