# 운영기관 식별자 Identifier

`krdsIdentifier`를 붙인 요소에 운영기관을 적고 `logoLabel`로 로고의 접근 가능한 이름을 지정합니다.

## 기본

요소에 `krdsIdentifier`를 붙이고 안내 문구를 내용으로 넣습니다. 로고는 그림이라 화면낭독기가 읽을 이름을 `logoLabel`로 줍니다. 보통 [푸터](/components/footer) 아래쪽에 둡니다.

<div class="demo vp-raw"><AngularDemo name="identifier/Basic" /></div>

<<< ./demos/identifier/Basic.ts

## 서비스 이름과 운영기관 이름이 다르면 무엇을 쓰나요? {#usage-tip}

운영 책임이 있는 기관의 정식 명칭을 씁니다. 문의 주소와 담당 부서는 [푸터](/components/footer)에 적어 누구에게 연락해야 하는지 알려 주세요.

## Angular에서 로고에 접근 가능한 이름을 주려면? {#implementation}

`krdsIdentifier`를 붙인 요소에 `[logoLabel]`로 로고 이름을 전달하고 운영 주체를 설명하는 문장은 요소 안에 넣습니다.

## API

## KrdsIdentifier

<ComponentApi name="KrdsIdentifier" />
