// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '김건일',      // 이름 (또는 닉네임)
  intro: '정보보안에 관심을 가지고 AI를 활용해 다양한 웹 프로젝트를 제작하며 개발 경험을 쌓아가는 학생입니다.',     // 한 줄 소개
  github: 'https://github.com/saltedsec',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/calculator/', code: 'https://github.com/saltedsec/calculator', summary: '사칙연산 계산기', learned: 'AI를 활용해 계산기를 완성했으며, 원하는 기능을 설명하고 결과물을 완성하는 AI 활용 경험을 쌓을 수 있었다.', image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/profilecard/', code: 'https://github.com/saltedsec/profilecard', summary: '개인 프로필 카드', learned: 'AI와 소통하며 나만의 프로필 카드를 완성했고, 아이디어를 웹페이지로 구현하는 경험을 했다.', image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/web-inline/', code: 'https://github.com/saltedsec/web-inline', summary: '보안회사 원페이지 웹사이트 (인라인 제작)', learned: 'Copilot 인라인 모드를 활용해 보안회사 웹사이트를 제작했으며, AI와 협업해 웹페이지를 만드는 경험을 쌓을 수 있었다.', image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/web-plan/', code: 'https://github.com/saltedsec/web-plan', summary: '보안회사 원페이지 웹사이트 (Plan 기반 제작)', learned: 'AI와 함께 웹사이트를 기획하고 구현하면서 아이디어를 구체적인 결과물로 만드는 경험을 했다.', image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/apple/', code: 'https://github.com/saltedsec/apple', summary: '사과게임', learned: 'AI를 활용해 사과게임을 완성하며 웹에서 게임 기능을 구현할 수 있다는 것을 경험했다.', image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/minesweeper/', code: 'https://github.com/saltedsec/minesweeper', summary: '지뢰찾기 게임', learned: 'AI를 활용해 지뢰찾기 게임을 제작하며 게임의 규칙을 웹으로 구현하는 경험을 했다.', image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://saltedsec.github.io/todo/', code: 'https://github.com/saltedsec/todo', summary: 'To-Do 리스트', learned: 'AI를 활용해 투두리스트를 제작하며 할 일 관리 기능을 웹으로 구현하는 경험을 했다.', image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://saltedsec.github.io/26-w09-diary/', code: 'https://github.com/saltedsec/26-w09-diary', summary: '감정 일기', learned: 'AI를 활용해 감정 일기 서비스를 제작하며 데이터 기록과 저장 기능을 경험했다.', image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://saltedsec.github.io/26-w10-weather/', code: 'https://github.com/saltedsec/26-w10-weather', summary: '실시간 날씨·미세먼지 대시보드', learned: 'AI를 활용해 실시간 날씨와 미세먼지 대시보드를 제작하며 API와 외부 데이터 활용에 관심을 갖게 되었다.', image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://saltedsec.github.io/26-w11-mobile-otp/', code: 'https://github.com/saltedsec/26-w11-mobile-otp', summary: '모바일 OTP', learned: 'AI를 활용해 모바일 OTP를 제작하며 일회용 인증 기술과 정보보안에 관심을 갖게 되었다.', image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://saltedsec.github.io/26-w12-password/', code: 'https://github.com/saltedsec/26-w12-password', summary: '비밀번호 보안 도구', learned: 'AI를 활용해 비밀번호 보안 도구를 제작하며 안전한 비밀번호 관리와 정보보안의 중요성을 배웠다.', image: 'w12-password.png',
  },
]
