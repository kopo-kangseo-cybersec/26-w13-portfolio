// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '박요셉',
  intro: '한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 · AI와 함께 기획하고 구현하며 보안과 웹의 원리를 익힌 한 학기 포트폴리오입니다.',
  github: 'https://github.com/yyoojjoo',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w04-calculator/',
    code: 'https://github.com/yyoojjoo/26-w04-calculator',
    summary: '사칙연산과 소수점 입력, 화면 초기화 기능을 갖춘 웹 계산기',
    learned: 'Gemini로 코드를 생성하고 HTML·CSS·JS 파일 분리부터 GitHub Pages 배포까지 전체 흐름을 처음 경험했습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w04-profilecard/',
    code: 'https://github.com/yyoojjoo/26-w04-profilecard',
    summary: '프로필 사진, 소개 문구, GitHub 링크와 다크 모드 전환을 담은 개인 프로필 카드',
    learned: 'AI가 만든 결과물을 여러 단계로 직접 수정하며 다크 모드 전환과 개인화 커스터마이징 방법을 익혔습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w05-web-inline/',
    code: 'https://github.com/yyoojjoo/26-w05-web-inline',
    summary: '취약점 진단과 모의해킹 서비스를 소개하는 보안회사 "시큐jo" 원페이지 웹사이트',
    learned: 'Copilot 인라인 방식으로 섹션별 HTML·CSS를 빠르게 반복 구현하며 즉흥적 개발의 장점과 한계를 체감했습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w05-web-plan/',
    code: 'https://github.com/yyoojjoo/26-w05-web-plan',
    summary: 'Plan 모드로 전체 구조와 명세를 먼저 설계해 구축한 보안회사 "NORTHSTAR Security" 웹사이트',
    learned: '구현 전에 설계를 먼저 잡는 Plan 방식이 시행착오를 크게 줄이고 일관된 완성도를 높여 준다는 점을 배웠습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w06-apple/',
    code: 'https://github.com/yyoojjoo/26-w06-apple',
    summary: '20×20 보드에서 드래그로 합이 10의 배수가 되는 사과를 수확하는 60초 타임어택 게임',
    learned: 'Pointer Events 기반 마우스·터치 드래그 처리와 중력 낙하 애니메이션을 구현하며 상태 관리 흐름을 익혔습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w06-minesweeper/',
    code: 'https://github.com/yyoojjoo/26-w06-minesweeper',
    summary: '초급·중급·고급 난이도, 첫 클릭 안전, 깃발·물음표 표시, Flood Fill 확장을 지원하는 지뢰찾기',
    learned: 'Freeform과 PRD 기반 개발을 직접 비교하며 명확한 요구사항 명세가 예외 처리와 완성도에 미치는 영향을 깨달았습니다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w08-todo/',
    code: 'https://github.com/yyoojjoo/26-w08-todo',
    summary: 'localStorage 저장, 카테고리 관리, 월간 달력 날짜 검색, 삭제 확인 팝업을 갖춘 반응형 할 일 앱',
    learned: 'Bootstrap과 Tailwind를 비교해 보고, PRD에 빈 입력 피드백과 키보드 포커스 관리 등 예외 UX를 반영했습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'GitHub Pages'],
    url: 'https://yyoojjoo.github.io/26-w09-diary/',
    code: 'https://github.com/yyoojjoo/26-w09-diary',
    summary: '다섯 가지 감정 선택과 필터링을 지원하며 Supabase DB에 일기를 기록하는 React 웹앱',
    learned: 'localStorage 대신 클라우드 DB와 RLS 정책을 먼저 정의해 기기 간 동기화와 환경변수 보안 관리의 중요성을 배웠습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://yyoojjoo.github.io/26-w10-weather/',
    code: 'https://github.com/yyoojjoo/26-w10-weather',
    summary: '기상 연동 SVG 배경, 24시간 기온 차트, 환경부 기준 미세먼지 지수를 제공하는 실시간 스마트 기상 대시보드',
    learned: 'Antigravity 에이전트로 계획부터 구현까지 진행하고, 공개 API와 비밀 키가 필요한 API의 보안 경계를 구분했습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://yyoojjoo.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/yyoojjoo/26-w11-mobile-otp',
    summary: 'Base32 비밀 키 발급, QR 코드 생성, 30초 주기 6자리 TOTP 검증과 시계 진단 패널을 제공하는 시뮬레이터',
    learned: '서버 통신 없는 무전송(Zero-Transmission) 원칙과 Web Crypto API(HMAC-SHA1) 기반 TOTP 원리를 직접 구현·검증했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://yyoojjoo.github.io/26-w12-password/',
    code: 'https://github.com/yyoojjoo/26-w12-password',
    summary: '비밀번호 강도 진단, crypto.getRandomValues() 안전 생성기, k-익명성 기반 유출 확인을 제공하는 "세이프키" 대시보드',
    learned: '빈 저장소에서 Vite를 직접 구성하고, SHA-1 해시 앞 5글자만 전송하는 최소 전송 원칙(k-익명성)을 Network 탭으로 검증했습니다.',
    image: 'w12-password.png',
  },
]
