# 디스클로저 Disclosure

`krds-disclosure`의 `[(expanded)]`를 연결하면 화면 상태에 따라 추가 설명을 열거나 닫을 수 있습니다.

## 기본

`label`로 펼침 버튼 문구를 주고, 펼침 상태는 `[(expanded)]`로 주고받습니다. 버튼은 `aria-expanded`·`aria-controls`로 콘텐츠 영역과 연결되고, 접혀 있는 동안 콘텐츠 영역은 `inert`로 초점과 보조기기 대상에서 제외됩니다.

<div class="demo vp-raw"><AngularDemo name="disclosure/Basic" /></div>

<<< ./demos/disclosure/Basic.ts

## 접힌 영역 안에 필수 정보를 넣어도 되나요? {#usage-tip}

접수 기한과 필수 서류는 항상 표시하고 예외 사례만 접어 두세요. 여러 질문을 한 목록으로 묶으려면 [아코디언](/components/accordion)을 사용합니다.

## Angular에서 초기 화면에 상세 조건을 노출하려면? {#implementation}

`signal(true)`로 시작한 값을 `[(expanded)]`에 연결합니다. 이후 사용자가 접으면 같은 시그널에 변경 상태가 반영됩니다.

## API

## KrdsDisclosure

<ComponentApi name="KrdsDisclosure" />
