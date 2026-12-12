# 숨긴 콘텐츠 sr-only

Angular 템플릿에서 `sr-only` 클래스를 직접 사용하면 별도 디렉티브 없이 화면 낭독기용 문구를 제공할 수 있습니다.

## 기본

요소에 KRDS CSS 클래스 `sr-only`를 붙이면 화면에서는 보이지 않고 스크린 리더로만 읽힙니다. Angular판은 따로 디렉티브 없이 이 클래스를 그대로 씁니다. 아래 예제의 가운데 문장은 화면에 표시되지 않습니다.

<div class="demo vp-raw"><AngularDemo name="sr-only/Basic" /></div>

<<< ./demos/sr-only/Basic.ts

## 사용법

[KRDS 스타일](/guide/getting-started)(`@krds.ui/angular/style.css`)만 불러오면 어디서나 쓸 수 있습니다. 조건에 따라 숨기려면 클래스 바인딩을 씁니다.

| 사용                     | 동작                                    |
| ------------------------ | --------------------------------------- |
| `class="sr-only"`        | 화면에서 숨기고 스크린 리더로 읽힙니다. |
| `[class.sr-only]="조건"` | 조건이 참일 때만 화면에서 숨깁니다.     |

```html
<!-- 아이콘만 보이는 버튼의 이름 -->
<button krdsButton icon><span class="sr-only">검색</span><i class="svg-icon ico-sch" aria-hidden="true"></i></button>

<!-- 좁은 화면에서만 제목을 숨김 -->
<h2 [class.sr-only]="compact()">검색 결과</h2>
```

## 화면에서 숨긴 문구가 두 번 읽히면 어떻게 하나요? {#usage-tip}

이미 보이는 이름과 숨긴 설명이 같은지 확인하세요. 아이콘만 있는 [버튼](/components/button)에는 동작을 한 번만 읽도록 이름을 하나의 방식으로 제공합니다.

## Angular에서 작은 화면에서만 이름을 숨기려면? {#implementation}

레이블에 `[class.sr-only]="compact()"`를 적용합니다. 텍스트 자체를 `@if`로 없애면 화면 낭독기에서도 이름이 사라집니다.
