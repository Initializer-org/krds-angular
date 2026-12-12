# 코치마크 Coach mark

각 `krds-coach-mark`에 단계 번호를 주고 `[(current)]`를 같은 시그널에 연결해 안내 순서를 제어합니다.

## 기본

단계마다 안내할 영역을 `<krds-coach-mark>`로 감싸고, 전체 단계(`steps`), 이 코치마크의 단계 번호(`step`, 1부터), 같은 `[(current)]`를 연결합니다. `current`가 `step`과 같은 코치마크에만 말풍선이 표시되며, 다음으로·이전으로 버튼이 `current`를 바꾸고 그만보기 버튼은 `(closed)`를 보냅니다. 첫 단계에는 이전으로, 마지막 단계에는 다음으로 버튼이 없습니다. 다음으로·이전으로를 누르면 새 단계의 말풍선 제목으로 초점이 옮겨 갑니다. 말풍선은 대상 요소 위쪽에 표시되므로 위에 여백을 둡니다.

안내 중인 영역은 KRDS 클래스로 강조합니다. 영역은 코치마크에 `txt-box`, 버튼은 그 버튼에 `coach-btn`을 현재 단계일 때만 붙입니다.

<div class="demo vp-raw"><AngularDemo name="coach-mark/Basic" /></div>

<<< ./demos/coach-mark/Basic.ts

## 안내가 끝난 뒤 같은 설명을 다시 보려면 어떻게 하나요? {#usage-tip}

‘사용법 다시 보기’ 버튼에서 첫 단계로 돌아가도록 연결하세요. 입력 중 자주 확인하는 조건은 해당 필드 옆 [도움말](/components/contextual-help)에도 제공합니다.

## Angular에서 안내를 닫은 뒤 다른 단계가 뜨지 않게 하려면? {#implementation}

모든 항목의 `[(current)]`를 같은 시그널에 연결하고 `(closed)="current.set(null)"`로 현재 단계를 비웁니다.

## API

## KrdsCoachMark

<ComponentApi name="KrdsCoachMark" />
