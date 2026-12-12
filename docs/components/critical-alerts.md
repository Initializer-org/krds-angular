# 긴급 공지 Critical alerts

`krds-critical-alerts`의 `message`에 긴급 공지를 적고 `linkHref`로 대응 방법을 안내합니다.

## 기본

`message`로 공지 문구를 주고, `linkHref`를 지정하면 링크가 표시됩니다. 링크 문구(`linkText`, 기본 `자세히 보기`)는 768px 미만 화면에서 숨겨지고 화살표 아이콘만 남습니다. 화면낭독기는 화면 폭과 관계없이 링크 문구를 링크 이름으로 읽습니다.

<div class="demo vp-raw"><AngularDemo name="critical-alerts/Basic" /></div>

<<< ./demos/critical-alerts/Basic.ts

## 타입

`type`에 따라 배지 문구가 `danger`는 긴급, `ok`는 안전, `info`(기본)는 안내로 표시됩니다.

<div class="demo vp-raw"><AngularDemo name="critical-alerts/Types" /></div>

<<< ./demos/critical-alerts/Types.ts

## 점검 공지에는 어떤 내용을 먼저 쓰나요? {#usage-tip}

중단되는 서비스와 시간을 본문 첫머리에 적고 대체 접수 방법은 [링크](/components/link)로 연결합니다. 링크를 열지 않아도 영향 범위를 알 수 있어야 합니다.

## Angular에서 점검 상세 페이지가 없으면 어떻게 하나요? {#implementation}

`message`에 필요한 안내를 모두 적고 `linkHref`를 생략합니다. 상세 페이지가 준비되면 `linkHref`와 `linkText`를 함께 지정하세요.

## API

## KrdsCriticalAlerts

<ComponentApi name="KrdsCriticalAlerts" />
