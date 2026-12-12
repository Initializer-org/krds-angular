# 텍스트 영역 Textarea

기본 텍스트 영역에 `krdsInput`을 붙이고 `krds-form-group`을 사용해 여러 줄 입력의 도움말과 오류를 표시합니다.

## 기본

기본 `<textarea>`에 `krdsInput`을 붙입니다. [텍스트 입력 필드](/components/input)와 같은 디렉티브라 [폼 그룹](/components/form-group) 안에서 레이블·도움말이 연결되고, 값은 `[(ngModel)]`, `formControlName`, `[formField]`로 받습니다.

글자 수를 표시하려면 `<krds-textarea>`로 감싸고 현재 글자 수를 `count`로 넘깁니다. `max`를 주면 최대 글자 수도 함께 표시됩니다. `max`는 표시만 하므로 입력 제한은 `maxlength`로 겁니다. 글자 수 표시가 필요 없으면 `<krds-textarea>` 없이 `<textarea krdsInput>`만 씁니다.

KRDS 스타일은 텍스트 영역의 크기 조절을 막아 둡니다(`resize: none`). 사용자가 높이를 조절하게 하려면 `style="resize: vertical"`처럼 직접 지정합니다.

<div class="demo vp-raw"><AngularDemo name="textarea/Basic" /></div>

<<< ./demos/textarea/Basic.ts

## 글자 수 제한을 넘겼을 때 입력한 내용을 지워야 하나요? {#usage-tip}

작성한 내용은 유지하고 허용 길이와 초과한 글자 수를 알려 주세요. 이름처럼 한 줄이면 충분한 항목은 [입력 필드](/components/input)를 사용합니다.

## Angular에서 여러 줄 입력을 반응형 폼에 연결하려면? {#implementation}

`ReactiveFormsModule`을 가져오고 `<textarea krdsInput formControlName="reason">`을 폼 그룹 안에 둡니다. 컨트롤의 길이 검증 오류를 도움말에 연결하세요.

## API

## KrdsTextarea

<ComponentApi name="KrdsTextarea" />

## KrdsInput

<ComponentApi name="KrdsInput" />
