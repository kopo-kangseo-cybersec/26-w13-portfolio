// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '박세정',      // 이름 (또는 닉네임)
  intro: '웹 컨텐츠 포트폴리오',     // 한 줄 소개
  github: 'https://github.com/parksj1999',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/26-w04-calculator/', code: 'https://github.com/parksj1999/26-w04-calculator', summary: '계산기 제작', learned: '처음으로 프로그램을 만들고 배포해 보았다.', image: '스크린샷 2026-12-07 093452.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/profilecard/', code: 'https://github.com/parksj1999/profilecard', summary: '프로필 카드 제작', learned: '여러 ai기능들을 써보아 마음대로 만들어 보았다.', image: '스크린샷 2026-12-07 094214.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/w05-web-inline/', code: 'https://github.com/parksj1999/w05-web-inline', summary: '웹 인라인을 생성', learned: '웹을 직접 만들어보아 구조를 배웠다.', image: '스크린샷 2026-12-07 094515.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/26-w05-web-plan/', code: 'https://github.com/parksj1999/26-w05-web-plan', summary: '플랜 모드를 사용하여 웹 만들기', learned: 'ai플랜 사용과 안 사용한 것의 차이를 실감했다.', image: '스크린샷 2026-12-07 094418.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/26-w06-apple/', code: 'https://github.com/parksj1999/26-w06-apple', summary: '게임 제작', learned: '직접 게임을 구성해보고 플레이 해 볼수 있어 좋았다.', image: '스크린샷 2026-12-07 094745.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/26-w06-minesweeper/', code: 'https://github.com/parksj1999/26-w06-minesweeper', summary: '지뢰찾기 게임 만들기', learned: '여러 기능들을 추가해 가며 게임을 만드는게 인상깊었다.', image: '스크린샷 2026-12-07 094934.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://parksj1999.github.io/26-w08-todo/', code: 'https://github.com/parksj1999/26-w08-todo', summary: '투 두 리스트 만들기', learned: '할 일과 여러 삭제 기능등, 유용한 기능들을 배웠다', image: '스크린샷 2026-12-07 095945.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://parksj1999.github.io/26-w09-diary/', code: 'https://github.com/parksj1999/26-w09-diary', summary: '감정일기 만들기', learned: '일기를 만들고 사이트 배포를 경험해서 좋았다.', image: '스크린샷 2026-12-07 100101.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://parksj1999.github.io/w10-weather/', code: 'https://github.com/parksj1999/w10-weather', summary: '날씨 알려주는 사이트', learned: '여러 수치 등 을 불러와 내 사이트에 적용해 보게 되어 인상 깊음', image: '스크린샷 2026-12-07 100228.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://parksj1999.github.io/26-w11-mobile-otp/', code: 'https://github.com/parksj1999/26-w11-mobile-otp', summary: '모바일 otp 사이트 제작', learned: '모바일 otp를 만들며 여러 배포를 하고 db도 만져 신기헀다', image: '스크린샷 2026-12-07 100455.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://parksj1999.github.io/26-w12-password/', code: 'https://github.com/parksj1999/26-w12-password', summary: '보안 도구 생성 사이트', learned: '유용한 도구를 직접 만들어 보아 좋았다.', image: '스크린샷 2026-12-07 100601.png',
  },
]
