import { useEffect, useId, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const STAGE_FILTERS = [
  { id: 'all', label: '전체 보기' },
  { id: 'foundation', label: '4~7주 · 기초 & 게임' },
  { id: 'webapp', label: '8~12주 · 웹앱 & 보안' },
]

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readStoredScheme() {
  try {
    const value = localStorage.getItem('color-scheme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applyColorSchemeMeta(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
}

function App() {
  const [selectedStage, setSelectedStage] = useState('all')
  const [activeProject, setActiveProject] = useState(null)
  const [storedScheme, setStoredScheme] = useState(() => readStoredScheme())

  const dialogRef = useRef(null)
  const dialogTitleId = useId()

  // 다른 탭에서의 테마 변경 동기화 및 시스템 변경 반영
  useEffect(() => {
    applyColorSchemeMeta(storedScheme)

    function handleStorage(event) {
      if (event.key === 'color-scheme') {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        setStoredScheme(next)
        applyColorSchemeMeta(next)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [storedScheme])

  // closedby="any" 미지원 브라우저용 라이트 디스미스 폴백
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    let pressedOutside = false
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    const onPointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  function handleToggleTheme() {
    const systemScheme = getSystemScheme()
    const currentRendered = storedScheme ?? systemScheme
    const targetScheme = currentRendered === 'dark' ? 'light' : 'dark'

    if (targetScheme === systemScheme) {
      try {
        localStorage.removeItem('color-scheme')
      } catch {
        // 스토리지 차단 시에도 현재 탭의 메타는 갱신
      }
      setStoredScheme(null)
    } else {
      try {
        localStorage.setItem('color-scheme', targetScheme)
      } catch {
        // 스토리지 차단 시에도 현재 탭의 메타는 갱신
      }
      setStoredScheme(targetScheme)
    }
  }

  function openProjectModal(project) {
    setActiveProject(project)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }

  function handleDialogClose() {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    setActiveProject(null)
  }

  const filteredProjects = projects.filter((item) => {
    if (selectedStage === 'foundation') return item.week <= 7
    if (selectedStage === 'webapp') return item.week >= 8
    return true
  })

  const liveCount = projects.filter((item) => Boolean(item.url)).length
  const pendingCount = projects.length - liveCount

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#projects-heading">
        결과물 목록으로 바로가기
      </a>

      <header className="site-topbar">
        <span className="course-badge">웹콘텐츠 제작 · 13주차 포트폴리오</span>
        <button
          type="button"
          className="theme-toggle"
          onClick={handleToggleTheme}
        >
          <span className="theme-option-dark">
            <span aria-hidden="true">🌙</span>
            <span>다크 모드로 보기</span>
          </span>
          <span className="theme-option-light">
            <span aria-hidden="true">☀️</span>
            <span>라이트 모드로 보기</span>
          </span>
        </button>
      </header>

      <section className="hero-card" aria-labelledby="profile-name">
        <div className="hero-main">
          <h1 id="profile-name" className="hero-title">
            {profile.name}의 웹콘텐츠 포트폴리오
          </h1>
          <p className="hero-intro">{profile.intro}</p>
        </div>

        <div className="hero-meta">
          <ul className="stats-list" aria-label="포트폴리오 요약">
            <li className="stat-item">
              <span className="stat-value">{projects.length}개</span>
              <span className="stat-label">전체 결과물</span>
            </li>
            <li className="stat-item">
              <span className="stat-value">{liveCount}개</span>
              <span className="stat-label">배포 완료</span>
            </li>
            {pendingCount > 0 && (
              <li className="stat-item">
                <span className="stat-value">{pendingCount}개</span>
                <span className="stat-label">배포 준비 중</span>
              </li>
            )}
          </ul>

          {profile.github && (
            <a
              className="github-profile-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub 프로필 보기 ↗
            </a>
          )}
        </div>
      </section>

      <main className="gallery-section" aria-labelledby="projects-heading">
        <div className="section-header">
          <h2 id="projects-heading" className="section-title">
            주차별 결과물 갤러리 ({filteredProjects.length}개)
          </h2>

          <div className="filter-group" role="group" aria-label="주차 구간 필터">
            {STAGE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="filter-btn"
                aria-pressed={selectedStage === filter.id}
                onClick={() => setSelectedStage(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid">
          {filteredProjects.map((project, index) => {
            const isAboveFold = index < 2
            const screenshotSrc = project.image ? `./screenshots/${project.image}` : ''

            return (
              <article key={project.repo} className="project-card">
                {screenshotSrc && (
                  <img
                    className="card-media"
                    src={screenshotSrc}
                    alt={`${project.title} 실행 화면 스크린샷`}
                    width={640}
                    height={400}
                    fetchPriority={isAboveFold ? 'high' : undefined}
                    loading={isAboveFold ? undefined : 'lazy'}
                  />
                )}

                <header className="card-header">
                  <div className="card-meta-row">
                    <span className="week-pill">{project.week}주차</span>
                    <span
                      className={`status-pill ${project.url ? 'status-pill--live' : 'status-pill--pending'}`}
                    >
                      {project.url ? '배포 완료' : '준비 중'}
                    </span>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                </header>

                <div className="card-body">
                  <p className="card-summary">{project.summary}</p>
                  <p className="card-learned">
                    <strong>배운 점:</strong> {project.learned}
                  </p>
                  <ul className="tool-list" aria-label="사용 기술 및 도구">
                    {project.tools.map((tool) => (
                      <li key={tool} className="tool-tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="card-footer">
                  {project.url ? (
                    <a
                      className="card-action-link card-action-link--primary"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      배포 사이트 ↗
                    </a>
                  ) : (
                    <span className="card-pending-label">배포 준비 중</span>
                  )}

                  {project.code && (
                    <a
                      className="card-action-link card-action-link--secondary"
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      저장소
                    </a>
                  )}

                  <button
                    type="button"
                    className="card-action-btn"
                    onClick={() => openProjectModal(project)}
                  >
                    상세 회고
                  </button>
                </footer>
              </article>
            )
          })}
        </div>
      </main>

      <footer className="site-footer">
        <p>© 2026 {profile.name} · 한국폴리텍대학 강서캠퍼스 사이버보안과</p>
        <p>React + JavaScript · 일반 CSS · Modern Web Guidance 적용</p>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby={dialogTitleId}
        onClose={handleDialogClose}
      >
        {activeProject && (
          <div className="dialog-inner">
            <div className="dialog-head">
              <div>
                <span className="week-pill">
                  {activeProject.week}주차 · {activeProject.repo}
                </span>
                <h1 id={dialogTitleId} className="dialog-title">
                  {activeProject.title}
                </h1>
              </div>

              <form method="dialog">
                <button type="submit" className="dialog-close-btn" autoFocus>
                  닫기
                </button>
              </form>
            </div>

            {activeProject.image && (
              <img
                className="dialog-media"
                src={`./screenshots/${activeProject.image}`}
                alt={`${activeProject.title} 상세 미리보기`}
                width={640}
                height={400}
                fetchPriority="low"
              />
            )}

            <dl className="dialog-details">
              <div className="dialog-detail-row">
                <dt>한 줄 설명</dt>
                <dd>{activeProject.summary}</dd>
              </div>
              <div className="dialog-detail-row">
                <dt>배운 점</dt>
                <dd>{activeProject.learned}</dd>
              </div>
              <div className="dialog-detail-row">
                <dt>사용 기술 및 도구</dt>
                <dd>{activeProject.tools.join(' · ')}</dd>
              </div>
              <div className="dialog-detail-row">
                <dt>배포 상태</dt>
                <dd>
                  {activeProject.url
                    ? activeProject.url
                    : '현재 로컬 구현 완료 상태이며 GitHub Pages 배포 설정을 준비 중입니다.'}
                </dd>
              </div>
            </dl>

            <div className="dialog-actions">
              {activeProject.url ? (
                <a
                  className="card-action-link card-action-link--primary"
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  배포 사이트 열기 ↗
                </a>
              ) : (
                <span className="card-pending-label">배포 준비 중</span>
              )}

              {activeProject.code && (
                <a
                  className="card-action-link card-action-link--secondary"
                  href={activeProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 저장소 보기 ↗
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
