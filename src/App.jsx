import { useEffect, useId, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const STAGES = [
  { id: 'all', label: '전체' },
  { id: 'foundation', label: '기초 웹 (4~5주)', min: 4, max: 5 },
  { id: 'interactive', label: '인터랙티브 (6~8주)', min: 6, max: 8 },
  { id: 'security-api', label: 'API · 보안 (9~12주)', min: 9, max: 12 },
]

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredOverride() {
  try {
    const value = localStorage.getItem('color-scheme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function resolveScreenshotPath(image) {
  if (!image) return ''
  const fileName = image.replace(/^(\.\/)?(public\/)?screenshots\//, '')
  return `./screenshots/${fileName}`
}

function App() {
  const [stage, setStage] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [overrideScheme, setOverrideScheme] = useState(() => getStoredOverride())
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme())

  const dialogRef = useRef(null)
  const dialogTitleId = useId()

  const renderedScheme = overrideScheme ?? systemScheme

  // Sync <meta name="color-scheme"> and cross-tab storage/system changes
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) {
      meta.content = overrideScheme ?? 'light dark'
    }
  }, [overrideScheme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleMediaChange = (e) => {
      setSystemScheme(e.matches ? 'dark' : 'light')
    }
    const handleStorage = (e) => {
      if (e.key === 'color-scheme') {
        setOverrideScheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null)
      }
    }

    media.addEventListener('change', handleMediaChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      media.removeEventListener('change', handleMediaChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  // Open modal via showModal() when a project is selected
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  // Mandatory fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e)
    }
    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  function handleToggleTheme() {
    const target = renderedScheme === 'dark' ? 'light' : 'dark'
    try {
      if (target === systemScheme) {
        localStorage.removeItem('color-scheme')
        setOverrideScheme(null)
      } else {
        localStorage.setItem('color-scheme', target)
        setOverrideScheme(target)
      }
    } catch {
      setOverrideScheme(target === systemScheme ? null : target)
    }
  }

  const activeStage = STAGES.find((item) => item.id === stage) ?? STAGES[0]
  const visibleProjects =
    activeStage.id === 'all'
      ? projects
      : projects.filter((p) => p.week >= activeStage.min && p.week <= activeStage.max)

  const deployedCount = projects.filter((p) => Boolean(p.url)).length
  const totalToolsCount = new Set(projects.flatMap((p) => p.tools)).size

  return (
    <>
      <a className="skip-link" href="#gallery">
        결과물 목록으로 바로가기
      </a>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-badge" aria-hidden="true">
              W13
            </span>
            <div className="brand-text">
              <p className="brand-title">{profile.name || '이름을 입력하세요'}</p>
              <p className="brand-sub">한국폴리텍대학 강서캠퍼스 사이버보안과 · 웹콘텐츠 제작</p>
            </div>
          </div>

          <div className="header-actions">
            {profile.github && (
              <a
                className="github-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub 프로필
              </a>
            )}

            <button
              type="button"
              className="icon-btn"
              onClick={handleToggleTheme}
              aria-label={
                renderedScheme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
              }
            >
              <span aria-hidden="true">{renderedScheme === 'dark' ? '☀️' : '🌙'}</span>
              <span>{renderedScheme === 'dark' ? '라이트 모드' : '다크 모드'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-main">
        <section className="hero" aria-labelledby="hero-heading">
          <p className="hero-eyebrow">2026-1 웹콘텐츠 제작 포트폴리오</p>
          <h1 id="hero-heading" className="hero-title">
            {profile.name || '이름을 입력하세요'}의 한 학기 웹 결과물
          </h1>
          <p className="hero-intro">
            {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
          </p>

          <ul className="hero-stats" aria-label="포트폴리오 요약 통계">
            <li className="stat-pill">
              <span>전체 결과물</span>
              <span className="stat-value">{projects.length}개</span>
            </li>
            <li className="stat-pill">
              <span>배포 완료</span>
              <span className="stat-value">{deployedCount}개</span>
            </li>
            <li className="stat-pill">
              <span>활용 기술·도구</span>
              <span className="stat-value">{totalToolsCount}종</span>
            </li>
          </ul>
        </section>

        <section id="gallery" className="gallery-section" aria-labelledby="gallery-heading">
          <div className="section-bar">
            <div>
              <h2 id="gallery-heading" className="section-heading">
                주차별 결과물 갤러리 ({visibleProjects.length}개)
              </h2>
              <p className="section-sub">
                4주차 기초 구현부터 12주차 웹 보안 도구까지 직접 만들고 배포한 프로젝트입니다.
              </p>
            </div>

            <div className="filter-group" role="group" aria-label="주차 구간 필터">
              {STAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="filter-btn"
                  aria-pressed={stage === item.id}
                  onClick={() => setStage(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card-grid">
            {visibleProjects.map((project, index) => {
              const imageSrc = resolveScreenshotPath(project.image)
              const isCriticalLcp = index < 2

              return (
                <article key={project.repo} className="card">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={`${project.week}주차 ${project.title} 실행 화면`}
                      width={1280}
                      height={800}
                      fetchPriority={isCriticalLcp ? 'high' : undefined}
                      loading={isCriticalLcp ? undefined : 'lazy'}
                    />
                  ) : (
                    <div className="card-placeholder">스크린샷 준비 중</div>
                  )}

                  <header>
                    <div className="card-meta">
                      <span className="week-badge">{project.week}주차</span>
                      <span className="status-badge">
                        {project.url ? '배포 완료' : '준비 중'}
                      </span>
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                  </header>

                  <div className="card-body">
                    <p className="card-summary">
                      {project.summary || '결과물 설명이 아직 입력되지 않았습니다.'}
                    </p>

                    {project.learned && (
                      <p className="card-learned">
                        <strong>배운 점:</strong> {project.learned}
                      </p>
                    )}

                    <ul className="tool-list" aria-label="사용 도구 및 기술">
                      {project.tools.map((tool) => (
                        <li key={tool} className="tool-tag">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer>
                    {project.url ? (
                      <a
                        className="btn-primary"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        배포 사이트
                      </a>
                    ) : (
                      <span className="btn-disabled">준비 중</span>
                    )}

                    {project.code && (
                      <a
                        className="btn-secondary"
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub 코드
                      </a>
                    )}

                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => setSelectedProject(project)}
                    >
                      자세히 보기
                    </button>
                  </footer>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © 2026 {profile.name || '포트폴리오'} · 웹콘텐츠 제작 포트폴리오
        </p>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby={dialogTitleId}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <>
            <div className="dialog-header">
              <div>
                <span className="week-badge">{selectedProject.week}주차</span>
                <h1 id={dialogTitleId} className="dialog-title">
                  {selectedProject.title}
                </h1>
              </div>
              <form method="dialog">
                <button type="submit" className="dialog-close" autoFocus>
                  닫기
                </button>
              </form>
            </div>

            <div className="dialog-content">
              {selectedProject.image && (
                <img
                  className="dialog-image"
                  src={resolveScreenshotPath(selectedProject.image)}
                  alt={`${selectedProject.title} 전체 화면 미리보기`}
                  width={1280}
                  height={800}
                  fetchPriority="low"
                />
              )}

              <p className="card-summary">{selectedProject.summary}</p>

              {selectedProject.learned && (
                <p className="card-learned">
                  <strong>이번 주차에서 배운 점:</strong> {selectedProject.learned}
                </p>
              )}

              <ul className="tool-list" aria-label="사용 도구 및 기술">
                {selectedProject.tools.map((tool) => (
                  <li key={tool} className="tool-tag">
                    {tool}
                  </li>
                ))}
              </ul>

              <div className="dialog-actions">
                {selectedProject.url ? (
                  <a
                    className="btn-primary"
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    배포 사이트 열기
                  </a>
                ) : (
                  <span className="btn-disabled">배포 준비 중</span>
                )}

                {selectedProject.code && (
                  <a
                    className="btn-secondary"
                    href={selectedProject.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub 저장소 보기
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}

export default App
