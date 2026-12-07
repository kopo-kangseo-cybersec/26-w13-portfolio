import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const normalize = (value) => String(value ?? '').trim().toLowerCase()

function App() {
  const [query, setQuery] = useState('')
  const [selectedTool, setSelectedTool] = useState('전체')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedProject, setSelectedProject] = useState(null)
  const [failedImages, setFailedImages] = useState({})

  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const searchId = useId()
  const dialogTitleId = useId()

  useEffect(() => {
    if (profile.name) {
      document.title = `${profile.name} | 웹콘텐츠 포트폴리오`
    }
  }, [])

  // 선택한 프로젝트가 바뀔 때 모달 <dialog>를 top layer로 엽니다.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedProject && !dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  const toolFilters = useMemo(() => {
    const counts = new Map()
    for (const project of projects) {
      for (const tool of project.tools ?? []) {
        counts.set(tool, (counts.get(tool) ?? 0) + 1)
      }
    }
    const popular = [...counts.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([tool]) => tool)
    return ['전체', ...popular]
  }, [])

  const stats = useMemo(() => {
    const liveCount = projects.filter((p) => Boolean(p.url)).length
    const weeks = projects.map((p) => p.week).filter((w) => typeof w === 'number')
    const minWeek = weeks.length ? Math.min(...weeks) : null
    const maxWeek = weeks.length ? Math.max(...weeks) : null
    return {
      total: projects.length,
      liveCount,
      weekRange: minWeek !== null && maxWeek !== null ? `${minWeek}~${maxWeek}주차` : '-',
    }
  }, [])

  const filteredProjects = useMemo(() => {
    const q = normalize(query)
    return projects.filter((project) => {
      const matchesTool =
        selectedTool === '전체' || (project.tools ?? []).includes(selectedTool)
      if (!matchesTool) return false
      if (!q) return true

      const searchable = [
        `${project.week}주차`,
        project.title,
        project.summary,
        project.learned,
        ...(project.tools ?? []),
      ]
        .map(normalize)
        .join(' ')

      return searchable.includes(q)
    })
  }, [query, selectedTool])

  const handleImageError = (repo) => {
    setFailedImages((prev) => ({ ...prev, [repo]: true }))
  }

  // Safari 등 closedby 미지원 브라우저용 백드롭 클릭 닫기 폴백
  const isOutsideDialog = (event, dialog) => {
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  }

  const handleDialogPointerDown = (event) => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    pressedOutsideRef.current = isOutsideDialog(event, dialog)
  }

  const handleDialogPointerUp = (event) => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    if (pressedOutsideRef.current && isOutsideDialog(event, dialog)) {
      dialog.close()
    }
    pressedOutsideRef.current = false
  }

  const handleDialogClose = () => {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.returnValue = ''
    }
    setSelectedProject(null)
  }

  const displayName = profile.name || '이름을 입력하세요'
  const displayIntro =
    profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요.'

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 건너뛰기
      </a>

      <header className="site-header">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">웹콘텐츠 제작 · 한 학기 포트폴리오</p>
            <h1 id="main-content" tabIndex={-1}>
              {displayName}
            </h1>
            <p className="hero-intro">{displayIntro}</p>
            {profile.github && (
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 프로필 보기
                </a>
                <a className="btn btn-secondary" href="#projects-section">
                  결과물 {stats.total}개 둘러보기
                </a>
              </div>
            )}
          </div>

          <dl className="hero-stats" aria-label="포트폴리오 요약">
            <div className="stat-item">
              <dt>제작 기간</dt>
              <dd>{stats.weekRange}</dd>
            </div>
            <div className="stat-item">
              <dt>전체 결과물</dt>
              <dd>{stats.total}개</dd>
            </div>
            <div className="stat-item">
              <dt>배포 완료</dt>
              <dd>{stats.liveCount}개</dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="site-main" id="projects-section">
        <section className="toolbar-section" aria-labelledby="gallery-heading">
          <div className="section-heading-row">
            <div>
              <h2 id="gallery-heading">주차별 결과물 갤러리</h2>
              <p className="section-subtitle" aria-live="polite">
                전체 {stats.total}개 중 {filteredProjects.length}개 표시 중
              </p>
            </div>

            <div className="view-toggle" role="group" aria-label="보기 방식 전환">
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                카드 보기
              </button>
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'timeline' ? 'is-active' : ''}`}
                aria-pressed={viewMode === 'timeline'}
                onClick={() => setViewMode('timeline')}
              >
                타임라인 보기
              </button>
            </div>
          </div>

          <div className="controls-row">
            <div className="search-field">
              <label htmlFor={searchId} className="visually-hidden">
                결과물 제목, 설명, 기술 검색
              </label>
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="제목, 배운 점, 기술로 검색..."
              />
            </div>

            <nav className="filter-pills" aria-label="기술별 필터">
              {toolFilters.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  className={`filter-pill ${selectedTool === tool ? 'is-active' : ''}`}
                  aria-pressed={selectedTool === tool}
                  onClick={() => setSelectedTool(tool)}
                >
                  {tool}
                </button>
              ))}
            </nav>
          </div>
        </section>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>조건에 맞는 결과물이 없습니다.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setQuery('')
                setSelectedTool('전체')
              }}
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="gallery-container">
            <ul
              className={
                viewMode === 'timeline' ? 'project-timeline' : 'project-grid'
              }
            >
              {filteredProjects.map((project, index) => {
                const hasImage =
                  Boolean(project.image) && !failedImages[project.repo]
                const isPriorityImage = index < 2

                return (
                  <li key={project.repo} className="project-slot">
                    <article className="project-card">
                      {hasImage ? (
                        <img
                          className="card-media"
                          src={`./screenshots/${project.image}`}
                          alt={`${project.week}주차 ${project.title} 실행 화면 스크린샷`}
                          width="1280"
                          height="800"
                          decoding="async"
                          fetchPriority={isPriorityImage ? 'high' : undefined}
                          loading={isPriorityImage ? undefined : 'lazy'}
                          onError={() => handleImageError(project.repo)}
                        />
                      ) : (
                        <div className="card-media card-media-fallback" aria-hidden="true">
                          <span>{project.week}주차</span>
                          <strong>{project.title}</strong>
                        </div>
                      )}

                      <header className="card-header">
                        <span className="week-badge">{project.week}주차</span>
                        <h3>{project.title}</h3>
                      </header>

                      <div className="card-content">
                        <p className="card-summary">
                          {project.summary || '설명이 아직 입력되지 않았습니다.'}
                        </p>
                        {project.learned && (
                          <p className="card-learned">
                            <strong>배운 점:</strong> {project.learned}
                          </p>
                        )}
                        {(project.tools ?? []).length > 0 && (
                          <ul className="tool-list" aria-label="사용 도구 및 기술">
                            {project.tools.map((tool) => (
                              <li key={tool} className="tool-tag">
                                {tool}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <footer className="card-footer">
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => setSelectedProject(project)}
                        >
                          자세히 보기
                          <span className="visually-hidden">
                            {' '}
                            — {project.title}
                          </span>
                        </button>

                        <div className="card-links">
                          {project.url ? (
                            <a
                              className="btn btn-primary"
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              배포 사이트
                              <span className="visually-hidden">
                                {' '}
                                ({project.title}, 새 창)
                              </span>
                            </a>
                          ) : (
                            <span className="status-pending">준비 중</span>
                          )}

                          {project.code && (
                            <a
                              className="btn btn-secondary"
                              href={project.code}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              GitHub
                              <span className="visually-hidden">
                                {' '}
                                ({project.title} 저장소, 새 창)
                              </span>
                            </a>
                          )}
                        </div>
                      </footer>
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            <strong>{displayName}</strong> · 한 학기 웹콘텐츠 포트폴리오
          </p>
          <div className="footer-links">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            )}
            <a href="#main-content">맨 위로</a>
          </div>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby={dialogTitleId}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="dialog-body">
            <div className="dialog-topbar">
              <span className="week-badge">{selectedProject.week}주차 결과물</span>
              <form method="dialog">
                <button
                  type="submit"
                  className="btn btn-ghost dialog-close-btn"
                  autoFocus
                >
                  닫기
                </button>
              </form>
            </div>

            <h1 id={dialogTitleId} className="dialog-title">
              {selectedProject.title}
            </h1>

            {selectedProject.image && !failedImages[selectedProject.repo] && (
              <img
                className="dialog-media"
                src={`./screenshots/${selectedProject.image}`}
                alt={`${selectedProject.week}주차 ${selectedProject.title} 상세 미리보기`}
                width="1280"
                height="800"
                decoding="async"
                fetchPriority="low"
              />
            )}

            <p className="dialog-summary">{selectedProject.summary}</p>

            {selectedProject.learned && (
              <div className="dialog-learned-box">
                <h2>배운 점 & 회고</h2>
                <p>{selectedProject.learned}</p>
              </div>
            )}

            {(selectedProject.tools ?? []).length > 0 && (
              <ul className="tool-list" aria-label="사용 도구 및 기술">
                {selectedProject.tools.map((tool) => (
                  <li key={tool} className="tool-tag">
                    {tool}
                  </li>
                ))}
              </ul>
            )}

            <div className="dialog-actions">
              {selectedProject.url ? (
                <a
                  className="btn btn-primary"
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="status-pending">배포 준비 중</span>
              )}
              {selectedProject.code && (
                <a
                  className="btn btn-secondary"
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 저장소 보기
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
