# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

4주차 계산기부터 12주차 비밀번호 보안 도구까지 한 학기 동안 제작한 11개의 웹 결과물을 한곳에 모은 반응형 포트폴리오 사이트입니다.
[`src/data/projects.js`](./src/data/projects.js) 데이터 파일을 기반으로 주차 구간별 필터링(전체 / 기초 웹 / 인터랙티브 / API·보안), 카드별 상세 회고 모달, 라이트·다크 모드 전환을 일반 CSS와 표준 HTML 기능으로 구현했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://leey102.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드**:
   - `css-layout`, `card`, `fluid-scaling`
   - `dialog`, `light-dismiss-a-dialog`
   - `dark-mode`, `dark-mode-toggle`
   - `optimize-image-priority`
2. **코드와 화면이 달라진 점 (스킬 없이 만들었을 때와의 차이)**:
   - **카드와 반응형 그리드 (`card`, `css-layout`, `fluid-scaling`)**: 고정 브레이크포인트 미디어 쿼리를 여러 개 작성하는 대신 `repeat(auto-fill, minmax(min(100%, 310px), 1fr))`와 카드 자체의 `container: card / inline-size`, `clamp(..., cqi, ...)`를 적용해 카드 폭에 맞춰 제목과 여백이 유연하게 조절되도록 구성했습니다.
   - **상세 보기 모달 (`dialog`, `light-dismiss-a-dialog`)**: `div` 오버레이와 수동 `z-index`, `Esc` 키·포커스 트랩 코드를 직접 구현하는 대신 네이티브 `<dialog>`와 `showModal()`, `closedby="any"`(미지원 브라우저용 `pointerdown`/`pointerup` 폴백 포함), `overscroll-behavior: contain`을 사용해 접근성과 배경 스크롤 차단을 표준 방식으로 처리했습니다.
   - **다크 모드 (`dark-mode`, `dark-mode-toggle`)**: JS 클래스 토글에만 의존하지 않고 `<meta name="color-scheme" content="light dark">`와 CSS `light-dark()`(미지원 브라우저용 `prefers-color-scheme` 폴백 포함)를 적용해 초기 깜빡임(FOUC) 없이 OS 설정을 기본으로 따르면서 수동 전환도 가능하게 만들었습니다.
   - **이미지 로딩 최적화 (`optimize-image-priority`)**: 초기 화면에 보이는 상단 2개 스크린샷에만 `fetchPriority="high"`를 지정하고, 나머지 스크린샷에는 `loading="lazy"`, 모달 내부 이미지에는 `fetchPriority="low"`를 적용해 첫 화면 로딩 우선순위를 분리했습니다.

## 결과물 점검 결과

- 4주차~12주차 결과물 **11개 모두** GitHub Pages 및 Netlify 배포 주소가 정상 응답(HTTP 200)하는 것을 확인했고, 각 실행 화면을 캡처해 `public/screenshots/`에 상대 경로로 연결했습니다.
- 기존 `projects.js`에서 `w04-calculator`의 `image` 값이 `'public/screenshots/w04-calculator.png'`로 적혀 있던 부분을 주석 기준(`'w04-calculator.png'`)에 맞게 정리해 배포 하위 경로(`/26-w13-portfolio/`)에서도 이미지가 깨지지 않도록 수정했습니다.

## 한 학기 회고

<!-- 아래 회고 초안을 본인 생각에 맞게 다듬어 주세요. -->

1. **가장 기억에 남는 결과물은 무엇이고, 왜 그런가요?**
   - 11주차 `모바일 OTP`와 12주차 `비밀번호 보안 도구`가 가장 기억에 남습니다. 단순 화면 구현을 넘어 `crypto.getRandomValues()`와 Web Crypto API, HIBP k-익명성 API처럼 사이버보안 전공에서 배운 암호학·프라이버시 원칙을 실제 웹 애플리케이션으로 직접 구현하고 Network 탭으로 검증해 볼 수 있었기 때문입니다.
2. **AI 도구는 Gemini 복사·붙여넣기 → Copilot 인라인 → Plan/Agent 모드 → Antigravity 순으로 바뀌었습니다. AI와 일하는 방식이 어떻게 달라졌나요?**
   - 처음 4주차에는 한 줄 요청으로 나온 코드를 그대로 복사·붙여넣기 하며 구현되는 것 자체가 신기했다면, 이후에는 PRD나 Plan으로 구조를 먼저 합의하고 파일 단위로 역할을 나눈 뒤, 마지막에는 Modern Web Guidance 같은 표준 지침서와 자체 검증(lint·build·브라우저 확인)까지 결합해 협업하는 방식으로 발전했습니다.
3. **처음(4주차)의 나와 지금의 나를 비교하면, 무엇을 할 수 있게 되었나요?**
   - 4주차에는 코드 구조를 읽거나 배포 원리를 잘 모른 채 결과만 확인했지만, 지금은 Vite 프로젝트 설정(`base: './'`), 환경변수(`.env`) 보안, API 레이어 분리, 접근성과 반응형 CSS, Git 브랜치와 GitHub Pages/Netlify 배포 흐름까지 스스로 점검하고 수정할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물이 있다면 무엇인가요?**
   - 보안 관제 대시보드나 취약점 진단 체크리스트처럼 백엔드 인증·권한 제어(RLS)까지 포함한 실전형 보안 웹 서비스를 추가로 제작해 `src/data/projects.js`에 이어서 기록하고 싶습니다.
