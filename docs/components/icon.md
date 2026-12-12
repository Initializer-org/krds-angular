# 아이콘 Icon

Angular에서는 KRDS 스타일시트를 불러온 뒤 `svg-icon`과 `ico-help` 같은 클래스를 함께 써서 아이콘을 표시합니다.

## 기본

`<i>` 요소에 `svg-icon`과 아이콘 클래스(`ico-help` 등)를 붙입니다. Angular 컴포넌트나 디렉티브 없이 KRDS 스타일시트만으로 그려집니다. 아이콘에는 대체 텍스트가 없으므로 `aria-hidden="true"`로 화면낭독기에서 숨기고, 아이콘만으로 의미를 전달할 때는 `sr-only` 텍스트를 함께 제공합니다.

<div class="demo vp-raw"><AngularDemo name="icon/Basic" /></div>

<<< ./demos/icon/Basic.ts

## 아이콘 목록

아이콘을 값으로 바꿔 쓸 때는 `class="svg-icon" [class]="icon"`처럼 고정 클래스와 바인딩을 함께 씁니다.

<div class="demo vp-raw"><AngularDemo name="icon/Gallery" /></div>

<<< ./demos/icon/Gallery.ts

## 아이콘만 있는 버튼에 이름을 어떻게 붙이나요? {#usage-tip}

돋보기 모양만으로 동작을 전달하기 어렵습니다. [버튼](/components/button)에 ‘검색’처럼 동작을 설명하는 접근 가능한 이름을 주고 장식 아이콘은 중복해서 읽히지 않게 합니다.

## Angular에서 도움말 아이콘을 쓰려면 무엇을 가져오나요? {#implementation}

KRDS 스타일을 앱에 포함한 후 `<i class="svg-icon ico-help" aria-hidden="true"></i>`를 사용합니다. 버튼 이름은 별도의 텍스트로 제공합니다.
