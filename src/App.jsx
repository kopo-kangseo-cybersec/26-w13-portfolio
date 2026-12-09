import { useState } from 'react'
import { profile, projects } from './data/projects.js'
const categories = ['전체', ...new Set(projects.map(p => p.category))]
export default function App() {
 const [category,setCategory]=useState('전체')
 const shown=projects.filter(p=>category==='전체'||p.category===category)
 return <>
  <a className="skip-link" href="#work">결과물로 바로 가기</a>
  <header className="site-header"><a className="brand" href="#top">SJ<span> / WEB & SECURITY</span></a><nav aria-label="주요 메뉴"><a href="#work">프로젝트</a><a href="#learning">학습 기록</a><a href={profile.github}>GitHub ↗</a></nav></header>
  <main id="top">
   <section className="hero"><div><p className="eyebrow">2026 · 한국폴리텍대학교 사이버보안과</p><h1>만들고, 확인하고,<br/><em>더 안전하게.</em></h1><p className="intro"><strong>{profile.name}</strong>의 웹 개발 기록.<br/>{profile.intro}</p><a className="primary" href="#work">프로젝트 살펴보기 <span aria-hidden="true">↓</span></a></div><aside aria-label="학습 흐름"><div className="orbit" aria-hidden="true">&lt;/&gt;<small>BUILD · VERIFY · REFLECT</small></div><p>01 화면과 인터랙션</p><p>02 데이터와 비동기 요청</p><p>03 권한과 최소 전송</p></aside></section>
   <section id="work" aria-labelledby="work-title"><div className="section-head"><div><p className="eyebrow">SELECTED COURSEWORK / 04—12</p><h2 id="work-title">직접 열어보는 결과물</h2></div><span>{projects.length}개 프로젝트 · 한 학기의 기록</span></div><div className="filters" role="group" aria-label="프로젝트 분야">{categories.map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="count" role="status">{shown.length}개 프로젝트</p><div className="projects">{shown.map((p,i)=><article key={p.repo}>
    <img src={`${import.meta.env.BASE_URL}screenshots/${p.image}`} alt={`${p.title} 실제 배포 화면`} width="1265" height="712" loading={i<3?'eager':'lazy'} decoding="async"/>
    <header><p className="project-meta">W{String(p.week).padStart(2,'0')} / {p.category}</p><h3>{p.title}</h3></header>
    <div className="project-content"><p>{p.summary}</p><p className="learned"><strong>배운 점</strong>{p.learned}</p><ul className="tags" aria-label="사용 기술">{p.tools.map(t=><li key={t}>{t}</li>)}</ul>{p.note&&<details><summary>검증 범위와 참고 사항</summary><p>{p.note}</p></details>}</div>
    <footer>{p.url?<a href={p.url} target="_blank" rel="noreferrer" aria-label={`사이트 보기: ${p.title} (새 탭)`}>사이트 보기 ↗</a>:<span className="pending">준비 중 · 연결 점검</span>}<a href={p.code} target="_blank" rel="noreferrer" aria-label={`코드 보기: ${p.title} (새 탭)`}>코드 보기 ↗</a></footer>
   </article>)}</div></section>
   <section id="learning" className="learning"><p className="eyebrow">WHAT I LEARNED</p><h2>결과물 뒤에 남은 기준</h2><div><article><b>01 / 요구사항</b><h3>명세를 검증 기준으로</h3><p>첫 클릭 안전과 승리 조건을 구체화하며 화면 완성과 요구사항 충족을 구분했습니다.</p></article><article><b>02 / 데이터</b><h3>저장 위치와 권한을 함께</h3><p>브라우저 저장소와 온라인 DB를 다루며 데이터 공유와 접근 제어를 함께 점검했습니다.</p></article><article><b>03 / 보안</b><h3>필요한 데이터만 전송</h3><p>OTP는 기기 안에서 계산하고 유출 조회에는 해시 접두부만 전송합니다. 데이터가 어디로 가는지 함께 확인했습니다.</p></article></div></section>
   <section className="verification"><p className="eyebrow">NEXT CHAPTER</p><h2>작은 결과물을, 다음 실력으로.</h2><p>프로젝트의 코드와 검증 기록을 계속 보완합니다.<br/>남은 검증 항목은 각 카드에서 구분해 기록했습니다.</p><a href={profile.github}>GitHub에서 이어지는 기록 ↗</a></section>
  </main><footer className="site-footer"><strong>{profile.name}</strong><span>2026 웹콘텐츠 제작 · 13주차 포트폴리오</span><a href="#top">맨 위로 ↑</a></footer>
 </>
}
