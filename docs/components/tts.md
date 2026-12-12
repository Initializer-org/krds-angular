# 음성 지원 TTS

버튼에 `krdsTts`를 붙이고 `[text]`에 안내 문장을 연결해 한국어 읽기와 중지를 제어합니다.

## 기본

기본 `<button>`에 `krdsTts`를 붙이고 읽을 글을 `text`로 줍니다. 버튼을 누르면 `text`를 한국어(`ko-KR`)로 읽고, 읽는 동안 정지 아이콘으로 바뀌어 다시 누르면 멈춥니다. 읽기 시작하면 `(play)`, 눌러서 멈추면 `(pause)`, 끝까지 읽으면 `(end)`를 보냅니다. 브라우저가 Web Speech API(`speechSynthesis`)를 지원하지 않거나 읽지 못하면 `(error)`로 알립니다.

<div class="demo vp-raw"><AngularDemo name="tts/Basic" /></div>

<<< ./demos/tts/Basic.ts

## 아이콘만

`label`이 없으면 아이콘만 표시되므로 `aria-label`로 버튼 이름을 제공합니다.

<div class="demo vp-raw"><AngularDemo name="tts/IconOnly" /></div>

<<< ./demos/tts/IconOnly.ts

## 크기

`size`로 `xsmall`, `small`, `medium`(기본) 중에서 고릅니다.

<div class="demo vp-raw"><AngularDemo name="tts/Sizes" /></div>

<<< ./demos/tts/Sizes.ts

## 아이콘 타입

`icon`으로 볼륨 아이콘(`volume`, 기본)과 재생 아이콘(`play`) 중에서 고릅니다.

<div class="demo vp-raw"><AngularDemo name="tts/IconTypes" /></div>

<<< ./demos/tts/IconTypes.ts

## 비활성화

<div class="demo vp-raw"><AngularDemo name="tts/Disabled" /></div>

<<< ./demos/tts/Disabled.ts

## 읽어 주기 기능이 있으면 화면 낭독기용 설명을 생략해도 되나요? {#usage-tip}

읽어 주기는 지정한 문장만 재생합니다. 아이콘의 이름이나 조작 안내는 [숨긴 콘텐츠](/components/sr-only) 등으로 별도 제공해 키보드와 화면 낭독기로도 확인할 수 있게 합니다.

## Angular에서 읽기 버튼이 폼을 제출하지 않게 하려면? {#implementation}

`<button type="button" krdsTts [text]="notice()">`로 작성합니다. 입력 변경에 따라 읽을 문장을 시그널로 갱신하세요.

## API

## KrdsTts

<ComponentApi name="KrdsTts" />
