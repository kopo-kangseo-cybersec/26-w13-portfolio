// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '최시은',
  intro: '보안 엔지니어를 목표로 하는 사이버보안과 학생, AI와 함께 만들고 직접 검증합니다',
  github: 'https://github.com/mojodori',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://mojodori.github.io/calculator/',
    code: 'https://github.com/mojodori/calculator',
    summary: '사칙연산과 키보드 입력을 지원하는 계산기',
    learned: 'AI가 만든 코드를 처음으로 읽고 고쳐 본 결과물',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w04-profilecard/',
    code: 'https://github.com/mojodori/26-w04-profilecard',
    summary: '사진, 소개, SNS 링크, 다크모드 전환을 담은 반응형 프로필 카드',
    learned: 'Gemini가 만든 코드를 단계별로 뜯어보고 직접 고치며 HTML/CSS 구조를 익힘',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w05-web-inline/',
    code: 'https://github.com/mojodori/26-w05-web-inline',
    summary: '섹션마다 HTML을 만들고 바로 CSS를 입혀 완성한 보안회사 원페이지 사이트',
    learned: 'Copilot 인라인 제안으로 섹션을 하나씩 쌓아 올리는 방식을 처음 경험',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w05-web-plan/',
    code: 'https://github.com/mojodori/26-w05-web-plan',
    summary: '같은 요구사항을 Plan 모드로 계획부터 세워 다시 만든 보안회사 사이트',
    learned: '계획을 먼저 검토하고 실행을 맡기는 방식과 인라인 방식의 차이를 비교',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w06-apple/',
    code: 'https://github.com/mojodori/26-w06-apple',
    summary: '드래그로 합이 10인 사과를 수확하는 1분 퍼즐 게임',
    learned: 'Pointer Events로 마우스와 터치 드래그를 함께 처리하고 최고 점수를 localStorage에 저장',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w06-minesweeper/',
    code: 'https://github.com/mojodori/26-w06-minesweeper',
    summary: '난이도 3단계, 첫 클릭 안전, chord 기능을 갖춘 클래식 지뢰찾기',
    learned: 'PRD 없이 만든 버전과 비교해 규칙을 수치로 적어 줄수록 빠지는 기능이 줄어든다는 것 확인',
    image: 'w07-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://mojodori.github.io/26-w08-todo/',
    code: 'https://github.com/mojodori/26-w08-todo',
    summary: '필터, 진행률, 마감일을 지원하고 새로고침해도 유지되는 To-Do 리스트',
    learned: '같은 PRD로 Bootstrap과 Tailwind 버전을 만들어 비교하고, HTML 태그 입력이 실행되지 않게 처리',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://mojodori.github.io/26-w09-diary/',
    code: 'https://github.com/mojodori/26-w09-diary',
    summary: '감정 5가지 중 하나를 골라 기록하고 Supabase에 저장하는 감정 일기',
    learned: 'RLS 정책을 걸고, Publishable Key가 브라우저에 그대로 보인다는 점을 직접 확인하며 키 관리 기준을 익힘',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://mojodori.github.io/26-w10-weather/',
    code: 'https://github.com/mojodori/26-w10-weather',
    summary: 'Open-Meteo API로 날씨, 미세먼지 등급, 24시간 기온 차트, 주간 예보를 보여 주는 대시보드',
    learned: '에이전트의 계획서를 먼저 검토하고, 결과가 계획과 맞는지는 끝까지 사람이 확인해야 한다는 것을 배움',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://mojodori.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/mojodori/26-w11-mobile-otp',
    summary: 'QR로 비밀 키를 등록하고 30초마다 6자리 코드를 보여 주는 TOTP 인증기 KEYSPACE',
    learned: 'TOTP를 직접 구현하며 2단계 인증 원리와 비밀 키를 localStorage에 평문 저장할 때의 위험을 이해',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://mojodori.github.io/26-w12-password/',
    code: 'https://github.com/mojodori/26-w12-password',
    summary: '강도 검사, 안전한 생성기, 유출 여부 확인을 한 화면에 모은 비밀번호 점검소',
    learned: 'HIBP에 해시 앞 5글자만 보내는 k-익명성 방식을 Network 탭으로 직접 확인',
    image: 'w12-password.png',
  },
]
