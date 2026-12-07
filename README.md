# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

4주차 계산기부터 12주차 비밀번호 보안 도구까지 한 학기 동안 제작하고 배포한 11개의 웹콘텐츠 결과물을 한눈에 볼 수 있는 반응형 카드 갤러리 포트폴리오입니다.
별도의 CSS 프레임워크 없이 일반 CSS로 구성했으며, 시스템 설정에 맞춰 자동 전환되는 라이트/다크 모드, 키보드 `Tab` 중심의 접근성, 카드를 눌러 상세 회고를 확인하는 네이티브 `<dialog>` 모달을 구현했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://parksj1999.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 이름(id)**
   - `ui-components/card`, `ui-components/dialog`, `ui-behaviors/animate-to-from-top-layer`, `visual-design/dark-mode`, `performance/optimize-image-priority`, `performance/defer-rendering-heavy-content`, `css/css-layout`, `css/responsive-design`, `accessibility/accessibility`, `visual-design/typography`
2. **가이드 적용 후 달라진 점**
   - **`card` / `css-layout`**: 카드 내부를 미디어·헤더·콘텐츠·푸터 4개 영역과 `subgrid`로 정렬하고, 제목 버튼의 `::after` 영역을 카드 전체로 확장하면서 하단 링크만 `z-index: 1`로 분리해 카드 클릭과 개별 링크 이동이 충돌하지 않게 했습니다.
   - **`dialog` / `animate-to-from-top-layer`**: 커스텀 `<div>` 모달과 `body { overflow: hidden }` 대신 네이티브 `<dialog>`(`.showModal()`), `overscroll-behavior: contain`, `@starting-style` + `transition-behavior: allow-discrete` + `overlay` 애니메이션(미지원 브라우저 폴백 포함)을 적용해 접근성과 스크롤 잠금 문제를 표준 방식으로 해결했습니다.
   - **`dark-mode`**: `<meta name="color-scheme" content="light dark" />`와 `:root`의 `color-scheme: light dark`, `light-dark()` + `prefers-color-scheme` 폴백을 함께 사용해 초기 깜빡임(FOUC)과 스크롤바 테마까지 시스템 설정에 맞추었습니다.
   - **`optimize-image-priority` / `defer-rendering-heavy-content`**: 상단 2개 이미지에는 `fetchPriority="high"`, 나머지 아래쪽 카드 이미지에는 `loading="lazy"`, 대화상자 이미지에는 `fetchPriority="low"`를 구분 적용하고, 7번째 이후 카드에만 `content-visibility: auto`를 적용했습니다.
   - **`accessibility` / `typography`**: 건너뛰기 링크(`.skip-link`), `role="list"`, 반복 링크 구분용 `.visually-hidden` 텍스트, `clamp()`와 `rem` 기반 유동 타이포그래피를 적용해 키보드 `Tab` 이동성과 모바일 가독성을 높였습니다.

## 결과물 점검 결과

- `src/data/projects.js`의 문법 오류(40번 줄 `image:` 키 누락)와 `url` 앞 공백(20·50번 줄), 저장소 `code` 주소 끝의 `.git` 접미사를 정리해 정상 빌드 및 링크 연결이 가능하도록 수정했습니다.
- 4~12주차 결과물 11개 모두 `src/data/projects.js`와 `public/screenshots/` 스크린샷 파일 연결을 마쳤습니다. (`npm run deploy` 후 배포 사이트에서 각 링크 최종 확인 예정)

## 한 학기 회고

<!--
1. 가장 기억에 남는 결과물은 무엇이고, 왜 그런가요?
2. AI 도구는 Gemini 복사·붙여넣기 → Copilot 인라인 → Plan/Agent 모드 → Antigravity 순으로 바뀌었습니다. AI와 일하는 방식이 어떻게 달라졌나요?
3. 처음(4주차)의 나와 지금의 나를 비교하면, 무엇을 할 수 있게 되었나요?
4. 앞으로 포트폴리오에 추가하고 싶은 결과물이 있다면 무엇인가요?
-->
