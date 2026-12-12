# 스낵바 Snackbar

루트에 `krds-snackbar`를 배치하고 `KrdsSnackbarService`를 주입해 화면에서 바로 실행할 후속 동작을 알립니다.

## 기본

`<krds-snackbar />`를 루트 컴포넌트 템플릿에 한 번만 두고, 어느 컴포넌트에서든 `inject(KrdsSnackbarService)`로 받은 서비스의 `show({ title, message, icon, action, onAction })`로 띄웁니다. `action`에 버튼 이름을 주면 텍스트 작업 버튼이 생기고, 누르면 스낵바를 닫고 `onAction`을 부릅니다(`onAction`에서 다시 `show()`하면 새 스낵바가 뜹니다). 닫기 버튼이나 `hide()`로 닫으며, 기본으로는 자동으로 사라지지 않고 `duration`(ms)을 주면 그 시간 뒤 닫힙니다. 닫기 버튼이나 작업 버튼으로 닫으면 초점을 스낵바에 들어오기 전 요소로 돌려줍니다. `icon`은 메시지 뜻을 강조할 때만 씁니다(`ico-success-fill`, `ico-information-fill`, `ico-error-fill`). 화면낭독기가 읽도록 `role="status"` 영역은 항상 두고 표시할 때만 내용을 넣습니다. 서버 렌더링 중에는 띄우지 않습니다. 화면 하단에 고정되므로 예제를 별도 화면(iframe)에 띄웁니다.

<DemoFrame src="/frame/snackbar/basic" title="스낵바 예제" :height="360" />

<<< ./demos/snackbar/Basic.ts

## 사용 지침

- 되돌리기, 다시 시도, 목록 이동처럼 사용자가 즉시 할 수 있는 간단한 조치를 메시지와 함께 줄 때 씁니다. 작업 버튼은 1개만 둡니다.
- 작업 버튼이 있으면 `duration`을 주지 않습니다. 시간이 지나 닫히면 키보드·화면낭독기 사용자가 작업 버튼에 닿기 전에 사라질 수 있습니다.
- 중요하거나 긴급한 메시지, 두 문장 이상의 설명은 긴급 공지나 모달을 씁니다. 추가 행동이 없는 한 줄 알림은 [토스트](/components/toast)를 씁니다.
- 한 페이지에 스낵바를 하나만 표시하고, 여러 개를 겹치거나 쌓지 않습니다. 떠 있는 동안 다시 `show()`하면 내용이 바뀝니다. 토스트와 같은 자리에 뜨므로 토스트와 함께 띄우지 않습니다.
- 하단 탭바나 플로팅 버튼과 겹치지 않게 앱의 전역 스타일에서 `.krds-snackbar { --krds-snackbar--bottom: 8rem }`처럼 위치를 조정합니다.
- 원본 KRDS에 구현이 없는 컴포넌트로, 가이드의 구조·위치와 디자인 토큰으로 만들었습니다.

## 삭제를 취소할 기회를 주려면 어떻게 하나요? {#usage-tip}

삭제한 항목을 복원할 수 있는 동안 ‘실행 취소’ 동작을 제공합니다. 조치가 필요 없는 짧은 완료 안내에는 [토스트](/components/toast)를 사용합니다.

## Angular에서 여러 화면이 하나의 스낵바를 공유하려면? {#implementation}

루트에 `krds-snackbar`를 한 번 배치합니다. 각 화면에서 `inject(KrdsSnackbarService)`로 서비스를 받아 `show`에 안내와 `onAction`을 전달합니다.

## API

## KrdsSnackbar

전역 스낵바를 그리는 자리입니다. 루트 컴포넌트에 한 번만 둡니다.

<ComponentApi name="KrdsSnackbar" />

## KrdsSnackbarService

<ComponentApi name="KrdsSnackbarService" />
