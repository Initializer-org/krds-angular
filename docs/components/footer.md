# 푸터 Footer

기본 `footer`에 `krdsFooter`를 붙여 기관 로고와 정책 링크를 페이지 하단의 안내 영역으로 구성합니다.

## 기본

기본 `<footer>`(contentinfo 랜드마크)에 `krdsFooter`를 붙이고, 영역마다 아래 속성을 붙인 요소를 넣으면 KRDS 푸터 구조로 배치합니다. `krdsFooterTop`(관련 사이트), `krdsFooterLogo`(로고), `krdsFooterContent`(기관 정보·링크), `krdsFooterBottom`(정책 링크·저작권) 안에는 KRDS 푸터 마크업을 그대로 넣습니다. 하단에는 [운영기관 식별자](/components/identifier)(`krdsIdentifier`)를 함께 둡니다.

푸터 레이아웃은 화면 폭 기준으로 바뀌므로 예제를 별도 화면(iframe)에 띄웁니다. 예제는 1024px 폭 화면을 축소해 PC 레이아웃으로 보여 줍니다. 768px 미만 화면에서는 모바일 레이아웃으로 바뀝니다.

<DemoFrame src="/frame/footer/basic" title="푸터 기본 예제" :height="420" :width="1024" />

<<< ./demos/footer/Basic.ts

## 운영 기관과 문의처는 어디에 표시하나요? {#usage-tip}

하단에 기관명, 주소, 실제 연락 가능한 전화번호를 함께 적습니다. 사이트 운영 주체를 짧게 강조하려면 [운영기관 식별자](/components/identifier)를 함께 사용하세요.

## Angular에서 공통 푸터는 어디에 두나요? {#implementation}

라우트마다 반복해서 넣지 않고 앱 셸의 `router-outlet` 다음에 `<footer krdsFooter>`를 둡니다. 경로별 연락처만 바인딩으로 바꾸세요.

## API

## KrdsFooter

<ComponentApi name="KrdsFooter" />

## KrdsFooterTop

<ComponentApi name="KrdsFooterTop" />

## KrdsFooterLogo

<ComponentApi name="KrdsFooterLogo" />

## KrdsFooterContent

<ComponentApi name="KrdsFooterContent" />

## KrdsFooterBottom

<ComponentApi name="KrdsFooterBottom" />

## KrdsIdentifier

<ComponentApi name="KrdsIdentifier" />
