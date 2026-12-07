// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '이의열',      // 이름 (또는 닉네임)
  intro: '한학기 포트폴리오 입니다.',     // 한 줄 소개
  github: 'https://github.com/leey102',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w04-calculator/', code: 'https://github.com/leey102/26-w04-calculator', summary: '계산기', learned: '코드 구상할필요 없이 설명한줄로 구현할수 있다는것이 신기했습니다.', image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w04-profilecard/', code: 'https://github.com/leey102/26-w04-profilecard', summary: '반응형 프로필카드', learned: '반응형으로 구현된것이 신기했습니다.', image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w05-web-inline/', code: 'https://github.com/leey102/26-w05-web-inline', summary: 'Copilot 인라인 생성으로 섹션별 HTML·CSS를 반복 구축한 보안회사 시큐닥터 원페이지 웹사이트', learned: '섹션 단위로 HTML과 CSS를 즉시 생성하며 시맨틱 구조와 앵커 내비게이션의 기본 흐름을 익혔습니다.', image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w05-web-plan/', code: 'https://github.com/leey102/26-w05-web-plan', summary: 'Copilot Plan 모드로 전체 설계를 먼저 세운 뒤 Agent로 구현한 보안회사 웹사이트', learned: '구현 전 Plan 단계에서 구조를 먼저 잡으면 인라인 방식보다 일관된 디자인과 완성도를 얻기 쉽다는 점을 배웠습니다.', image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w06-apple/', code: 'https://github.com/leey102/26-w06-apple', summary: '8×8 격자에서 합이 10의 배수가 되도록 사과를 드래그해 점수를 얻는 1분 퍼즐 게임', learned: 'PRD 문서로 게임 규칙과 상태 변화를 먼저 정의하고 HTML·CSS·JS를 분리해 구현하는 방법을 익혔습니다.', image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w06-minesweeper/', code: 'https://github.com/leey102/26-w06-minesweeper', summary: '첫 클릭 안전 보장과 난이도·사용자 지정 보드 크기를 지원하는 클래식 지뢰찾기 게임', learned: '첫 클릭 이후 지뢰를 배치하는 예외 처리와 재귀 탐색 로직을 바닐라 JS로 설계하는 과정을 경험했습니다.', image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://leey102.github.io/26-w08-todo/', code: 'https://github.com/leey102/26-w08-todo', summary: '일정·마감일·카테고리·반복 일정과 진행률을 관리하고 localStorage에 저장하는 To-Do 웹앱', learned: 'Tailwind CSS와 Bootstrap의 차이를 비교하고, XSS 방지 텍스트 처리와 localStorage 상태 관리의 한계를 이해했습니다.', image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://ey-diary.netlify.app/', code: 'https://github.com/leey102/26-w09-diary', summary: '5가지 감정 선택과 필터링을 지원하며 Supabase DB에 일기를 저장하는 반응형 감정 일기장', learned: '클라이언트 환경변수(.env) 관리와 Supabase RLS 정책(using (true))의 공개 범위 및 보안 한계를 점검했습니다.', image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://ey-weather.netlify.app/', code: 'https://github.com/leey102/26-w10-weather', summary: 'Open-Meteo API로 실시간 기상·미세먼지·24시간 추이·주간 예보를 시각화한 대시보드', learned: 'API 통신 레이어 분리, 400ms 디바운스, 공개 API와 비밀 키가 필요한 API의 보안 경계(BFF·HTTPS)를 배웠습니다.', image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://ey-otp.netlify.app/', code: 'https://github.com/leey102/26-w11-mobile-otp', summary: 'RFC 6238 기반 30초 TOTP 생성·QR 등록 및 실시간 2단계 인증 검증을 제공하는 보안 스튜디오', learned: 'crypto.getRandomValues()와 Web Crypto API로 외부 전송 없는(Zero-Transmission) TOTP 연산과 테스트 벡터 검증을 구현했습니다.', image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://leey102.github.io/26-w12-password/', code: 'https://github.com/leey102/26-w12-password', summary: 'k-익명성 기반 HIBP 유출 점검, CSPRNG 비밀번호 생성기, AES-GCM 메모 금고를 통합한 CyberPass Guard', learned: 'Vite 프로젝트를 직접 구성하며 base: "./" 설정과 SHA-1 앞 5글자만 전송하는 k-익명성 프라이버시 원리를 체득했습니다.', image: 'w12-password.png',
  },
]
