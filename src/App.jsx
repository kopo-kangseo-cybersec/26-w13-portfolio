import { useEffect, useState } from 'react'
import { GitHubIcon, ShieldCodeIcon } from './components/Icons.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import ScreenshotDialog from './components/ScreenshotDialog.jsx'
import { profile, projects } from './data/projects.js'

const WEEK_FILTERS = [
  { id: 'all', label: '전체', match: () => true },
  { id: 'w4-6', label: '4–6주차 · 기초·게임', match: (week) => week >= 4 && week <= 6 },
  { id: 'w7-9', label: '7–9주차 · 앱·데이터', match: (week) => week >= 7 && week <= 9 },
  { id: 'w10-12', label: '10–12주차 · API·보안', match: (week) => week >= 10 && week <= 12 },
]

function App() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [filterAnnouncement, setFilterAnnouncement] = useState('')
  const [previewProject, setPreviewProject] = useState(null)

  const weeks = projects.map((p) => p.week)
  const minWeek = weeks.length > 0 ? Math.min(...weeks) : 0
  const maxWeek = weeks.length > 0 ? Math.max(...weeks) : 0
  const uniqueToolsCount = new Set(projects.flatMap((p) => p.tools ?? [])).size

  const activeFilter = WEEK_FILTERS.find((f) => f.id === selectedFilter) ?? WEEK_FILTERS[0]
  const visibleProjects = projects.filter((project) => activeFilter.match(project.week))

  useEffect(() => {
    if (profile.name) {
      document.title = `${profile.name} | 웹 개발 포트폴리오`
    }
  }, [])

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter.id)
    const count = projects.filter((p) => filter.match(p.week)).length
    setFilterAnnouncement(`${filter.label} 필터 선택됨, ${count}개의 프로젝트가 표시됩니다.`)
  }

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 건너뛰기
      </a>

      <header className="site-header">
        <div className="container site-header-inner">
          <a href="#profile" className="brand-link">
            <span className="brand-mark" aria-hidden="true">
              <ShieldCodeIcon />
            </span>
            <span className="brand-text">{profile.name || '포트폴리오'}</span>
          </a>

          <nav aria-label="주요 영역">
            <ul className="nav-list">
              <li>
                <a href="#profile" className="nav-link">
                  소개
                </a>
              </li>
              <li>
                <a href="#projects" className="nav-link">
                  프로젝트 ({projects.length})
                </a>
              </li>
              {profile.github && (
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link nav-link-github"
                  >
                    <GitHubIcon />
                    <span>
                      GitHub
                      <span className="visually-hidden"> (새 탭에서 열림)</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="site-main">
        <section id="profile" className="profile-section">
          <div className="container">
            <div className="profile-card">
              <div className="profile-content">
                <p className="profile-eyebrow">웹 개발 포트폴리오</p>
                <h1 className="profile-name">
                  {profile.name || '이름을 입력하세요'}
                </h1>
                <p className="profile-intro">
                  {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
                </p>

                <div className="profile-actions">
                  <a href="#projects" className="btn btn-primary">
                    프로젝트 {projects.length}개 보기
                  </a>
                  {profile.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <GitHubIcon />
                      <span>
                        GitHub 프로필
                        <span className="visually-hidden"> (새 탭에서 열림)</span>
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <dl className="profile-stats">
                <div className="stat-item">
                  <dt>완성 프로젝트</dt>
                  <dd>{projects.length}개</dd>
                </div>
                <div className="stat-item">
                  <dt>진행 주차</dt>
                  <dd>
                    {minWeek}–{maxWeek}주차
                  </dd>
                </div>
                <div className="stat-item">
                  <dt>활용 도구·기술</dt>
                  <dd>{uniqueToolsCount}종</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="projects" className="gallery-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">프로젝트 갤러리</h2>
                <p className="section-subtitle">
                  {minWeek}주차부터 {maxWeek}주차까지 직접 만들고 배포한 {projects.length}개의
                  웹 프로젝트입니다. 스크린샷을 선택하면 크게 볼 수 있습니다.
                </p>
              </div>

              <div className="filter-group" role="group" aria-label="주차별 프로젝트 필터">
                {WEEK_FILTERS.map((filter) => {
                  const isActive = selectedFilter === filter.id
                  const count = projects.filter((p) => filter.match(p.week)).length
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      className={`filter-button ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => handleFilterChange(filter)}
                    >
                      <span>{filter.label}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="visually-hidden" aria-live="polite" aria-atomic="true">
              {filterAnnouncement}
            </p>

            <div className="gallery-container">
              <ul className="project-grid">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.repo}
                    project={project}
                    index={index}
                    onPreview={setPreviewProject}
                  />
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <p className="footer-copy">
            {profile.name} · 웹콘텐츠 제작 포트폴리오 ({minWeek}–{maxWeek}주차, 총{' '}
            {projects.length}개 프로젝트)
          </p>
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub 바로가기
              <span className="visually-hidden"> (새 탭에서 열림)</span>
            </a>
          )}
        </div>
      </footer>

      <ScreenshotDialog
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  )
}

export default App
