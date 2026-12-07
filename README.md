# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 「웹콘텐츠 제작」 13주차 최종 포트폴리오입니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고했습니다.

## 소개

4주차 계산기부터 12주차 비밀번호 보안 도구까지 한 학기 동안 제작한 11개의 웹 결과물을 한눈에 모아 볼 수 있는 반응형 포트폴리오 사이트입니다. 상단에서 전체 요약과 주차 구간 필터(기초·게임 / 웹앱·보안)를 제공하고, 각 카드의 실행 스크린샷과 배운 점을 확인하거나 상세 회고 모달로 자세히 살펴볼 수 있도록 구성했습니다. 라이트/다크 모드를 모두 지원하며, 일반 CSS만으로 깔끔하고 가독성 높은 카드 갤러리 형태로 디자인했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://yyoojjoo.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드(id)**
   - `css-layout`, `card`, `fluid-scaling`, `responsive-design`
   - `dialog`, `light-dismiss-a-dialog`
   - `dark-mode`, `dark-mode-toggle`
   - `optimize-image-priority`, `typography`

2. **가이드 적용으로 달라진 점**
   - **카드 그리드와 정렬 (`css-layout`, `card`, `fluid-scaling`)**: 뷰포트 크기 기반 미디어 쿼리를 여러 개 작성하는 대신 `repeat(auto-fill, minmax(min(100%, 310px), 1fr))`와 `grid-template-rows: subgrid`를 적용해 행마다 카드의 이미지·제목·본문·하단 버튼 줄이 들쑥날쑥하지 않고 가지런히 맞도록 구성했습니다. 각 카드에 `container: card / inline-size`와 `clamp(... cqi ...)`를 적용해 카드가 놓인 공간 크기에 맞춰 제목 크기가 부드럽게 변하도록 했습니다.
   - **네이티브 모달 (`dialog`, `light-dismiss-a-dialog`)**: `<div>`와 `z-index`로 직접 모달과 `Esc` 키·포커스 트랩을 구현하지 않고 브라우저 기본 `<dialog>` + `.showModal()`을 사용했습니다. `closedby="any"`와 미지원 브라우저 폴백, 그리고 `dialog:modal` / `dialog::backdrop`의 `overscroll-behavior: contain`을 적용해 배경 페이지 스크롤이 함께 밀리는 현상을 막았습니다.
   - **다크 모드와 테마 전환 (`dark-mode`, `dark-mode-toggle`)**: `<meta name="color-scheme" content="light dark">`와 초기 FOUC 방지 인라인 스크립트를 두고, CSS에서 `:root:has(> head > meta[name="color-scheme"][content="..."])`와 `light-dark()`(미지원 브라우저용 `prefers-color-scheme` 폴백 포함)를 사용해 시스템 테마를 기본으로 따르면서 사용자가 원할 때만 테마를 전환할 수 있게 했습니다.
   - **이미지 로딩 우선순위 (`optimize-image-priority`)**: 첫 화면에 바로 보이는 상단 카드 2개의 스크린샷에는 `fetchPriority="high"`를 적용하고, 아래쪽 카드 스크린샷에는 `loading="lazy"`를 적용해 초기 화면 렌더링 지연을 줄였습니다.
   - **스킬 없이 만들었다면**: 과거 방식대로 `div` 기반 커스텀 모달에 `overflow: hidden`으로 스크롤을 잠그고, `.dark` 클래스 분기와 뷰포트 기준 미디어 쿼리만 나열해 코드가 길어지고 접근성(포커스 복원, 키보드 내비게이션) 처리가 누락되기 쉬웠을 것입니다.

## 결과물 점검 결과

11개 결과물의 GitHub 저장소와 배포 링크를 하나씩 접속해 점검했습니다.

- **정상 접속 확인 (10개)**: `26-w04-calculator`, `26-w05-web-inline`, `26-w05-web-plan`, `26-w06-apple`, `26-w06-minesweeper`, `26-w08-todo`, `26-w09-diary`, `26-w10-weather`, `26-w11-mobile-otp`, `26-w12-password`의 GitHub Pages(`https://yyoojjoo.github.io/<repo>/`) 주소가 모두 HTTP 200으로 정상 열리는 것을 확인했습니다.
- **조치 및 확인이 필요한 항목 (2건)**:
  - **4주차 반응형 프로필 카드 (`26-w04-profilecard`)**: 로컬 폴더에는 `index.html`, `style.css`, `script.js`가 구현되어 있으나 아직 원격 저장소 푸시 및 GitHub Pages 설정이 완료되지 않아 배포 URL 접속 시 404가 발생했습니다. 기준에 따라 `projects.js`의 `url`을 비워 두고 화면에는 **"배포 준비 중"**으로 표시했으며, 로컬 실행 화면 스크린샷과 저장소 링크를 함께 연결했습니다.
  - **9주차 감정 일기 (`26-w09-diary`)**: 기존에 제출했던 Netlify 주소가 HTTP 401을 반환해 정상 접속되는 GitHub Pages 배포 주소(`https://yyoojjoo.github.io/26-w09-diary/`)로 연결했습니다. 화면 실행 시 Supabase 목록 조회에서 `TypeError: Failed to fetch`가 표시되어, Supabase 무료 프로젝트 일시정지(Paused) 여부를 대시보드에서 확인·복구할 예정입니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**
   - 11주차 **모바일 OTP**와 12주차 **비밀번호 보안 도구**가 가장 기억에 남습니다. 단순히 화면이 예쁘게 동작하는 것을 넘어, `crypto.getRandomValues()`와 `window.crypto.subtle`(HMAC-SHA1, SHA-1)을 활용해 비밀 키나 비밀번호가 서버로 전송되지 않는 무전송 원칙과 해시 앞 5글자만 전송하는 k-익명성 최소 전송 원칙을 브라우저 Network 탭으로 직접 눈으로 확인하며 보안 원리를 체감할 수 있었기 때문입니다.

2. **AI와 일하는 방식의 변화**
   - 4주차에는 Gemini가 만들어 준 코드를 복사·붙여넣기하며 화면을 띄우는 데 집중했고, 5주차에는 Copilot 인라인 생성과 Plan 모드를 비교하며 "코드를 치기 전에 설계와 명세를 먼저 세우는 것"의 중요성을 배웠습니다. 이후 PRD 작성과 Agent 모드, 그리고 Antigravity IDE로 넘어오면서는 단순한 코드 생성 요청이 아니라 요구사항 정리 → 구현 계획 검토 → 실행 결과 검증과 디버깅까지 주도적으로 지휘하는 방식으로 협업 방식이 크게 발전했습니다.

3. **4주차의 나와 지금의 나 비교**
   - 4주차에는 `git commit`과 파일 분리(`index.html`, `style.css`, `script.js`), GitHub Pages 배포 개념조차 낯설었습니다. 지금은 빈 저장소에서 Vite + React 프로젝트를 직접 구성하고, 환경변수(`.env`)와 API 키 보안 경계를 지키며, 브라우저 개발자 도구와 웹 표준 지침(`modern-web-guidance`)을 바탕으로 반응형·접근성·보안을 스스로 점검하고 배포할 수 있게 되었습니다.

4. **앞으로 포트폴리오에 추가하고 싶은 결과물**
   - 지금까지 배운 Web Crypto API, Supabase 인증(Auth/RLS), 그리고 반응형 UI 설계 역량을 결합해, 실제 사용자 인증과 권한 제어가 적용된 보안 점검 체크리스트 웹앱이나 간단한 네트워크/취약점 학습 대시보드를 만들어 `projects.js`에 추가하고 싶습니다.
