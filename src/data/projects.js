// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '전민준 (Bowie)',
  intro: '한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 · AI와 함께 웹을 설계하고 보안을 구현합니다.',
  github: 'https://github.com/TheModernAlamo',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: 'calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/calculator/',
    code: 'https://github.com/TheModernAlamo/calculator',
    summary: 'Gemini로 코드를 생성하고 GitHub Pages로 배포한 사칙연산 웹 계산기',
    learned: '처음으로 직접 결과물을 만들고 GitHub Pages로 배포·제출하는 전체 흐름을 익혔다',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: 'w4-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w4-profilecard/',
    code: 'https://github.com/TheModernAlamo/w4-profilecard',
    summary: '프로필 소개, 링크 섹션, 다크모드 전환을 담은 반응형 프로필 카드',
    learned: 'AI로 초안을 만들고 HTML·CSS·JS 구조를 뜯어보며 직접 수정하는 법을 배웠다',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: 'w5-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w5-web-inline/',
    code: 'https://github.com/TheModernAlamo/w5-web-inline',
    summary: 'Copilot 인라인 생성으로 섹션별 HTML·CSS를 반복 제작한 보안회사(Silver Staillion) 웹사이트',
    learned: '섹션 단위로 인라인 생성을 반복하며 웹페이지 구조를 단계적으로 완성하는 과정을 익혔다',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: 'w5-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w5-web-plan/',
    code: 'https://github.com/TheModernAlamo/w5-web-plan',
    summary: 'Copilot Plan 모드로 계획을 먼저 세운 뒤 Agent 실행으로 구현한 KERN SECURITY 웹사이트',
    learned: '같은 요구사항이라도 Plan 모드로 먼저 설계하니 원하는 방향에 훨씬 가깝게 구현할 수 있었다',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: 'w6-applegame',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w6-applegame/',
    code: 'https://github.com/TheModernAlamo/w6-applegame',
    summary: '이웃한 숫자 사과를 드래그해 합을 10의 배수로 맞춰 수확하는 1분 제한시간 퍼즐 게임',
    learned: 'PRD를 바탕으로 드래그 판정·열 낙하·localStorage 최고 점수 저장 등 게임 로직을 구현했다',
    image: 'w06-applegame.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: 'w6-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w6-minesweeper/',
    code: 'https://github.com/TheModernAlamo/w6-minesweeper',
    summary: '초급·중급·고급 및 커스텀 보드와 첫 클릭 안전을 지원하는 클래식 지뢰찾기 게임',
    learned: 'freeform과 PRD 버전을 비교하며 구체적인 요구사항을 먼저 정의할수록 구현이 정확해진다는 점을 배웠다',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: 'w8-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://themodernalamo.github.io/w8-todo/',
    code: 'https://github.com/TheModernAlamo/w8-todo',
    summary: 'PRD 검토를 거쳐 Bootstrap과 Tailwind를 비교한 뒤 완성한 Taskflow 투두리스트',
    learned: 'Tailwind의 커스터마이징 편의성을 체감했고 입력값 검증으로 XSS 같은 보안 취약점도 보완했다',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: 'w9-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://themodernalamo.github.io/w9-diary/',
    code: 'https://github.com/TheModernAlamo/w9-diary',
    summary: 'React와 Supabase 연동으로 완성한 감정 일기 웹앱',
    learned: '클라우드 DB(Supabase) 연동 시 환경변수(.env) 관리와 RLS 보안 정책의 필요성을 확인했다',
    image: 'w09-diary.png',
    imageWidth: 880,
    imageHeight: 595,
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: 'w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://themodernalamo.github.io/w10-weather/',
    code: 'https://github.com/TheModernAlamo/w10-weather',
    summary: 'Open-Meteo API로 실시간 날씨·미세먼지·24시간 SVG 차트·공항 항공편 위험도를 시각화한 대시보드',
    learned: 'Antigravity의 Implementation Plan으로 구조를 먼저 설계하고 공개 API와 비밀 키 API의 보안 차이를 이해했다',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React', 'Netlify'],
    url: 'https://mobile-totp.netlify.app/',
    code: 'https://github.com/TheModernAlamo/26-w11-mobile-otp',
    summary: 'Web Crypto API로 브라우저 로컬에서 TOTP 키 생성·QR 연동·2단계 인증을 시뮬레이션하는 ZeroAuth 웹앱',
    learned: '서버 통신 없이도 crypto.getRandomValues()와 HMAC-SHA1으로 스마트폰 Authenticator와 6자리 OTP가 동기화되는 원리를 구현했다',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://themodernalamo.github.io/26-w12-password/',
    code: 'https://github.com/TheModernAlamo/26-w12-password',
    summary: 'CSPRNG 비밀번호 생성, 엔트로피 기반 강도 분석, HIBP k-익명성 유출 조회를 로컬에서 처리하는 Password Guard',
    learned: 'Vite 프로젝트를 직접 구성하고 거부 샘플링(CSPRNG)과 5자리 해시 접두사만 전송하는 k-익명성 보안을 구현했다',
    image: 'w12-password.png',
  },
]
