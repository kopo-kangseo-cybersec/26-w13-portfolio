# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

4주차부터 12주차까지 제작한 11개의 웹 결과물을 `src/data/projects.js`에서 읽어 와 한눈에 볼 수 있게 정리한 **파스텔 블루 톤**의 심플한 포트폴리오 사이트입니다. 상단에는 프로필 소개와 전체/배포 완료 현황을 두고, 본문에는 주차별 카드 갤러리를 배치해 모바일과 데스크톱 어디서나 편하게 볼 수 있도록 구성했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://yoooooeun.github.io/portfolio/

## Modern Web Guidance 활용

- **참고한 가이드**:
  - `css/css-layout`, `ui-components/card`, `css/size-aware-styling`: `repeat(auto-fill, minmax(min(100%, 300px), 1fr))` 반응형 그리드와 `grid-template-rows: subgrid`, `container-type: inline-size`를 적용해 카드 행 높이와 내부 여백이 화면·컨테이너 폭에 맞춰 자연스럽게 정렬되도록 구성했습니다. (스킬 없이 만들었다면 고정 높이나 여러 미디어 쿼리 브레이크포인트를 수동으로 작성했을 것입니다.)
  - `performance/optimize-image-priority`: 첫 화면에 바로 보이는 상단 스크린샷 2장에는 `fetchPriority="high"`를 지정하고, 아래쪽 카드 이미지에는 `loading="lazy"`와 `decoding="async"`를 적용했으며, `aspect-ratio: 16 / 10`으로 이미지 로딩 전 레이아웃 밀림(CLS)을 방지했습니다.
  - `visual-design/color`, `visual-design/typography`, `accessibility/accessibility`: 파스텔 블루 배경(`#f2f7fd`, `#dfeeff`) 위에서도 WCAG 4.5:1 이상 대비를 만족하는 텍스트·버튼 색상을 사용하고, `clamp()` 유동 타이포그래피, `text-wrap: balance`/`pretty`, `본문으로 바로가기` 스킵 링크, `:focus-visible` 포커스 링, `forced-colors` 및 `prefers-reduced-motion` 대응을 반영했습니다.

## 결과물 점검 결과

- 4주차 계산기부터 12주차 비밀번호 보안 도구까지 총 11개 저장소와 GitHub Pages 배포 URL(`https://yoooooeun.github.io/...`)이 모두 정상(HTTP 200)으로 열리는 것을 확인했습니다.
- 저장소 복제 주소(`.git` 포함)는 웹에서 바로 열 수 있는 GitHub 저장소 주소로 정리해 `src/data/projects.js`의 `code` 항목에 반영했습니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물**
   - 11주차 **모바일 OTP**와 12주차 **비밀번호 보안 도구**가 가장 기억에 남습니다. 단순한 화면 구현을 넘어 사이버보안 전공과 직접 맞닿아 있는 Web Crypto API, TOTP 원리, 비밀번호 유출 점검(HIBP)을 직접 브라우저에서 구현해 보며 배운 내용을 실제 서비스 형태로 연결할 수 있었기 때문입니다.

2. **AI와 일하는 방식의 변화**
   - 4주차에는 Gemini가 만들어 준 코드를 복사·붙여넣기하며 수정하는 수준이었지만, 5주차 Copilot 인라인과 Plan 모드를 거치면서 먼저 구조를 설계한 뒤 구현을 맡기는 법을 익혔습니다. 이후 PRD 기반 Agent 협업과 Antigravity IDE를 사용하면서는 구현 계획을 검토하고, 스킬(`modern-web-guidance`) 같은 기준을 주고 검증하는 방식으로 협업 방식이 발전했습니다.

3. **처음(4주차)과 지금의 변화**
   - 처음에는 HTML/CSS 파일 하나를 올리고 GitHub Pages로 배포하는 과정도 낯설었지만, 지금은 React + Vite 프로젝트를 직접 구성하고, 외부 API 연동과 브라우저 보안 API를 다루며, `projects.js`처럼 데이터와 화면을 분리해 유지보수 가능한 포트폴리오를 직접 배포할 수 있게 되었습니다.

4. **앞으로 추가하고 싶은 결과물**
   - 한 학기 동안 익힌 프론트엔드·보안 지식을 바탕으로, 간단한 모의 해킹 방어 시뮬레이터나 보안 점검 체크리스트 대시보드를 추가로 만들어 `projects.js`에 이어서 기록하고 싶습니다.
