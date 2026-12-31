---
title: 디스클로저 Disclosure 펼침 상태와 시그널 연결
description: 'Angular에서 krds-disclosure의 expanded를 signal과 연결하세요. 처음부터 펼치기, 버튼으로 접기, 키보드 초점과 aria-expanded 확인 방법을 예제로 설명합니다.'
---

# 디스클로저 Disclosure

Angular 디스클로저는 `[(expanded)]`에 연결한 시그널로 보충 설명을 열고 닫습니다. `signal(false)`로 시작하면 접힌 상태이고 `signal(true)`로 시작하면 처음부터 내용이 보입니다.

## 기본

`label`로 펼침 버튼 문구를 주고, 펼침 상태는 `[(expanded)]`로 주고받습니다. 버튼은 `aria-expanded`·`aria-controls`로 콘텐츠 영역과 연결되고, 접혀 있는 동안 콘텐츠 영역은 `inert`로 초점과 보조기기 대상에서 제외됩니다.

<div class="demo vp-raw"><AngularDemo name="disclosure/Basic" /></div>

<<< ./demos/disclosure/Basic.ts

## 접힌 설명 안의 링크에 초점이 가나요? {#keyboard-check}

접힌 동안에는 `inert`가 적용돼 Tab 키로 내부 링크에 접근할 수 없습니다. 아래 순서로 펼침 상태와 초점 이동을 확인하세요.

1. ‘신청 방법 자세히 보기’ 버튼에 초점을 두고 Enter로 펼칩니다. `aria-expanded`가 `true`로 바뀝니다.
2. Tab을 누르면 ‘신청서 예제’ 링크로 이동합니다.
3. Shift와 Tab을 함께 눌러 버튼으로 돌아온 뒤 Space로 접습니다. 다시 Tab을 누르면 숨겨진 링크를 건너뜁니다.

## 접힌 영역 안에 필수 정보를 넣어도 되나요? {#usage-tip}

접수 기한과 필수 서류는 항상 표시하고 예외 사례만 접어 두세요. 여러 질문을 한 목록으로 묶으려면 [아코디언](/components/accordion)을 사용합니다.

## Angular에서 초기 화면에 상세 조건을 노출하려면? {#implementation}

`signal(true)`로 시작한 값을 `[(expanded)]`에 연결합니다. 이후 사용자가 접으면 같은 시그널에 변경 상태가 반영됩니다.

## API

## KrdsDisclosure

<ComponentApi name="KrdsDisclosure" />
