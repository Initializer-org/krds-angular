# 접근 가능한 미디어 Accessible multimedia

`figure`에 `krdsMedia`를 붙이고 `heading`으로 제목을 지정한 뒤 내부에 기본 동영상 재생기를 배치합니다.

## 동영상

기본 `<figure>`에 `krdsMedia`를 붙이고 `heading`(필수)에 제목을 줍니다. 재생기는 브라우저 기본 재생기(`<video controls>`)를 그대로 넣으므로 `src`·`poster`·`width`·`preload` 등은 `<video>`에 바로 씁니다. 한국어 자막은 `<track kind="captions" srclang="ko" default>`로 넣어 기본으로 켜고, 다른 언어 자막도 `<track>`을 더 넣습니다. `krdsMediaTranscript`를 붙인 요소에 원고를 넣으면 재생기 아래 **원고 보기**로 펼칠 수 있습니다.

<div class="demo vp-raw"><AngularDemo name="media/Video" /></div>

<<< ./demos/media/Video.ts

## 오디오

`<audio controls>`를 넣습니다. 오디오는 자막이 화면에 보이지 않으므로 원고를 제공합니다.

<div class="demo vp-raw"><AngularDemo name="media/Audio" /></div>

<<< ./demos/media/Audio.ts

## 외부 재생기

유튜브처럼 외부 재생기를 쓸 때는 `<iframe>`을 넣습니다. 제목과 원고 영역이 붙고, `<iframe>`은 폭에 맞춰 16:9로 표시됩니다. 자막은 외부 재생기에서 관리하고, `<iframe>`에는 `title`을 꼭 답니다.

```html
<figure krdsMedia heading="민원 신청 안내 영상">
  <iframe src="https://www.youtube-nocookie.com/embed/영상ID" title="민원 신청 안내 영상" allowfullscreen></iframe>
  <div krdsMediaTranscript>
    <p>민원 신청은 세 단계로 진행됩니다. …</p>
  </div>
</figure>
```

## 사용 지침

- 미디어를 만들 때 대체 정보(자막·원고·화면 해설·수어)를 함께 계획합니다. 녹화용 대본을 활용하면 원고를 만들기 쉽습니다.
- 여러 대체 정보를 제공하기 어렵다면 가장 많은 사용자가 쓸 수 있는 원고(설명적 원고)를 제공합니다.
- 대체 정보에는 미디어의 모든 정보를 담습니다. 화면에 보이는 배열·움직임과, 화면에 없는 박수 소리 같은 효과음도 적습니다.
- 자막은 오디오와 시간을 맞추고(WebVTT), 영상 속 중요한 시각 요소와 겹치지 않게 합니다.
- 영상 속 정보를 전하는 글자·도형은 배경과 4.5:1 이상의 명도 대비를 갖게 합니다.
- 화면 해설 버전이나 수어 영상이 있으면 원고 안에 링크로 안내합니다.
- 미디어를 바꾸면 대체 정보도 함께 고칩니다.

## 접근성

- 브라우저 기본 재생기라 재생·탐색·음량·전체 화면·자막 켜기를 키보드와 화면낭독기로 조작하고, 자막은 운영체제의 자막 크기·색 설정을 따릅니다. 자막 기본 모양은 KRDS 가이드대로 반투명 검은 배경에 흰 글자입니다.
- 제목(`figcaption`)은 미디어 영역(`figure`)의 이름이 됩니다. `title` 속성은 마우스를 올리면 기본 툴팁으로 뜨므로 제목은 `heading`으로 받습니다. 화면에서 숨겨야 하면 `hideHeading`을 지정합니다(화면낭독기는 읽음).
- 앱이 개발 모드(`isDevMode()`)일 때 자막과 원고가 모두 없거나(오디오·외부 재생기는 원고가 없으면), 자동 재생(`autoplay`)을 켜면 콘솔에 경고합니다(배포 빌드에서는 출력하지 않음).

## 소리 없이도 내용을 이해하려면 무엇을 제공하나요? {#usage-tip}

말소리와 중요한 효과음을 자막으로 제공하고 영상에서만 보이는 절차는 [텍스트 목록](/components/text-list)으로도 정리하세요. 재생 전에는 영상 주제를 알 수 있도록 제목을 붙입니다.

## Angular에서 자막 파일과 대본은 어디에 넣나요? {#implementation}

`figure krdsMedia` 안의 동영상에 `track`으로 자막을 연결합니다. 재생기 다음에는 `krdsMediaTranscript`를 붙인 영역에 대본을 넣습니다.

## API

## KrdsMedia

<ComponentApi name="KrdsMedia" />

## KrdsMediaTranscript

<ComponentApi name="KrdsMediaTranscript" />
