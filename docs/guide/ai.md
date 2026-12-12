---
title: AI 도구용 문서와 개발 지침
description: 'KRDS Angular의 AI 개발 지침과 llms.txt, llms-full.txt를 이용해 컴포넌트 예제와 API, 원문 주소를 확인하는 방법입니다.'
---

# AI로 개발하기

KRDS Angular의 [문서 목차](/llms.txt)에서 컴포넌트를 찾고 [전체 문서](/llms-full.txt)에서 예제 코드와 API를 확인하세요. 문서마다 원문 주소가 있어 생성된 코드의 근거를 비교할 수 있습니다.

## 프로젝트에는 무엇을 추가하나요? {#project-setup}

<a href="/ai/guidelines.md" download>개발 지침</a>에서 필요한 규칙을 프로젝트의 `AGENTS.md` 등에 합치세요. Cursor에서는 <a href="/ai/krds-angular.mdc" download>규칙 파일</a>을 `.cursor/rules/`에 저장할 수 있습니다. 기존 지침과 겹치는 부분과 적용 범위를 먼저 확인하세요.

## 한 문서의 코드와 API만 전달하려면 어떻게 하나요? {#single-document}

<a href="/ai/components/button.md" download>버튼 Markdown</a>처럼 문서 경로 앞에 `/ai`를 붙이고 `.md`를 덧붙이면 해당 문서의 패키지 버전과 원문, 예제를 함께 받을 수 있습니다. 가이드도 <a href="/ai/guide/application.md" download>신청서 Markdown</a>처럼 제공합니다.

[문서 목차](/llms.txt)에서 필요한 Markdown 파일을 고르세요. API 표에서 항목 이름 옆의 링크를 누르면 그 행의 주소가 복사됩니다. 답변을 검토할 때 같은 버전의 원문과 대조하세요.

## 답변의 근거는 어디에서 확인하나요? {#verify-sources}

목차와 전체 문서에서 컴포넌트 이름 옆의 링크를 따라가면 해당 질문과 답변을 바로 볼 수 있습니다. 예를 들어 파일 업로드의 [사용 질문](/components/file-upload#usage-tip)에서 첨부 완료 기준을, [구현 답변](/components/file-upload#implementation)에서 파일 상태를 다루는 방법을 확인하세요. 지원하는 속성과 이벤트는 [API](/components/file-upload?tab=api)에서 확인할 수 있습니다.

## 예제 코드를 요청하려면 어떻게 하나요? {#prompt-example}

다음처럼 패키지와 확인할 원문을 지정하세요.

```text
@krds.ui/angular로 신청인 이름과 본인확인 수단을 받는 폼을 작성해 줘.
https://angular.krds.initializer.org/ai/guidelines.md 지침과
https://angular.krds.initializer.org/llms-full.txt의 입력, 라디오, 버튼 API를 사용해 줘.
빈 이름과 미선택 오류를 처리하고 참고한 원문 링크를 함께 알려 줘.
```

생성된 코드를 [민원 신청서 예제](/guide/application)와 대조하고 설치된 버전의 타입으로 확인하세요. 이 파일들은 개발 도구에 문맥을 제공하며 검색 노출이나 AI 인용을 보장하지 않습니다.
