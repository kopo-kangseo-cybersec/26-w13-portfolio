// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '김태윤',
  intro: '한국폴리텍대학 강서캠퍼스 사이버보안과에서 웹 개발과 보안을 함께 탐구하며 만든 한 학기 결과물 포트폴리오입니다.',
  github: 'https://github.com/taeyoon-hack',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: 'calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/calculator/',
    code: 'https://github.com/taeyoon-hack/calculator',
    summary: '네온 글래스 테마와 계산 내역 표시를 적용한 사칙연산 웹 계산기',
    learned: 'Gemini로 생성한 HTML·CSS·JS 코드를 직접 읽고 수정해 GitHub Pages로 처음 배포해 본 경험',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/26-w04-profilecard/',
    code: 'https://github.com/taeyoon-hack/26-w04-profilecard',
    summary: '다크 모드 전환과 접근성 속성을 갖춘 반응형 개인 프로필 카드',
    learned: 'AI 코드를 단계적으로 다듬으며 반응형 레이아웃, 다크 모드 토글, aria 접근성 속성을 익힘',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/26-w05-web-inline/',
    code: 'https://github.com/taeyoon-hack/26-w05-web-inline',
    summary: 'SecureCore 콘셉트로 네비게이션·서비스·소개·연락처를 구성한 보안회사 원페이지 사이트',
    learned: 'Copilot 인라인 생성으로 섹션 단위 HTML과 CSS를 반복 작성하며 원페이지 레이아웃 흐름을 익힘',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/26-w05-web-plan/',
    code: 'https://github.com/taeyoon-hack/26-w05-web-plan',
    summary: '보안 진단·모의해킹·컨설팅을 소개하는 Aegis Security 반응형 원페이지 웹사이트',
    learned: 'Plan 모드로 구조를 먼저 설계한 뒤 구현하면 인라인 생성보다 일관된 결과물이 나옴을 체감함',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: 'apple-game',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/apple-game/',
    code: 'https://github.com/taeyoon-hack/apple-game',
    summary: '8×8 격자에서 숫자 사과를 드래그해 합이 10의 배수가 되면 수확하는 60초 아케이드 게임',
    learned: 'Copilot Agent와 함께 마우스·터치 드래그 선택과 최고 점수 저장 로직을 구현하고 게임 규칙을 직접 다듬음',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: 'MineSweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/MineSweeper/',
    code: 'https://github.com/taeyoon-hack/MineSweeper',
    summary: '초급·중급·고급 난이도와 7세그먼트 카운터를 구현한 클래식 레트로 지뢰찾기 게임',
    learned: 'PRD 작성과 Plan 검토·보완을 거쳐 에이전트에 구현을 맡기는 체계적 개발 흐름을 익힘',
    image: 'w07-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://taeyoon-hack.github.io/26-w08-todo/',
    code: 'https://github.com/taeyoon-hack/26-w08-todo',
    summary: '카테고리 태그, 실시간 검색, 인라인 수정, XSS 방어를 갖춘 할 일 관리 웹 앱',
    learned: '동일 PRD로 Bootstrap과 Tailwind 버전을 비교·선택하고 textContent 기반 XSS 방어와 예외 처리를 적용함',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://ty-diary.netlify.app/',
    code: 'https://github.com/taeyoon-hack/26-w09-diary',
    summary: 'Windows 95/98 레트로 창 UI와 Supabase 계정별 RLS 보안을 적용한 감정 일기장 「마음의 기록」',
    learned: '프론트엔드 검사가 아닌 Supabase Auth와 DB RLS 정책으로 사용자별 데이터 접근을 통제하는 보안 구조를 익힘',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://tycloudy.netlify.app/',
    code: 'https://github.com/taeyoon-hack/26-w10-weather',
    summary: 'MS-DOS·Windows 3.x 레트로 테마와 동적 대기질·24시간 SVG 차트를 제공하는 기상 대시보드',
    learned: 'UI와 API 통신 레이어 분리, 400ms 디바운스, Public API와 BFF 프록시 보안 차이 및 Mixed Content 차단을 이해함',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://otp-11.netlify.app/',
    code: 'https://github.com/taeyoon-hack/26-w11-mobile-otp',
    summary: 'RFC 6238 TOTP 발급·검증과 비트 단위 내부 연산을 시각화한 무전송 2FA 검증 스튜디오',
    learned: 'crypto.getRandomValues() CSPRNG와 Web Crypto API HMAC-SHA1, Big-Endian 8바이트 패킹으로 표준 TOTP를 구현함',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://passtaey.netlify.app/',
    code: 'https://github.com/taeyoon-hack/26-w12-password',
    summary: '엔트로피 분석, CSPRNG 생성기, k-익명성 HIBP 유출 조회, AES-256-GCM 암호화 금고 대시보드',
    learned: 'Vite 프로젝트를 직접 구성하고 SHA-1 앞 5자리 k-익명성 조회와 PBKDF2·AES-256-GCM 클라이언트 암호화를 구현함',
    image: 'w12-password.png',
  },
]
