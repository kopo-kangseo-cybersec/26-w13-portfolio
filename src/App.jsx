import { profile, projects } from './data/projects.js'
import './App.css'

function App() {
  return (
    <main>
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.intro}</p>
      </header>
      <ul className="grid">
        {projects.map((p) => (
          <li key={p.repo} className="card">
            {p.image && <img src={`./screenshots/${p.image}`} alt={`${p.title} 화면`} loading="lazy" />}
            <h2>[{p.week}주차] {p.title}</h2>
            <p>{p.summary}</p>
            <p>배운 점: {p.learned}</p>
            {p.url ? <a href={p.url}>배포 사이트</a> : <span>준비 중</span>} · <a href={p.code}>저장소</a>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
