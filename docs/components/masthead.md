# 공식 배너 Masthead

페이지 상단 요소에 `krdsMasthead`를 붙이고 내용에 공식 정부 서비스 안내 문구를 적습니다.

## 기본

페이지 맨 위 요소에 `krdsMasthead`를 붙이고 문구를 내용으로 넣습니다. KRDS 스타일이 id `krds-masthead`를 기준으로 적용되므로 `id`는 기본값 그대로 둡니다.

<div class="demo vp-raw"><AngularDemo name="masthead/Basic" /></div>

<<< ./demos/masthead/Basic.ts

## 공식 배너에 기관별 안내를 넣어도 되나요? {#usage-tip}

공식 배너는 정부 서비스임을 알리는 용도로 사용합니다. 실제 운영 주체는 [운영기관 식별자](/components/identifier)에 별도로 표시하고 예제 문구는 해당하는 서비스에만 적용하세요.

## Angular에서 공식 배너의 ID를 직접 지정해야 하나요? {#implementation}

`krdsMasthead`가 적용하는 `krds-masthead` 식별자를 사용합니다. 같은 ID를 가진 요소를 별도로 만들지 말고 공통 템플릿에 한 번만 배치하세요.

## API

## KrdsMasthead

<ComponentApi name="KrdsMasthead" />
