import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const INTEREST_TAGS = ['Security', 'Web', 'Cloud']

const SKY_STARS = [
  { cx: 52, cy: 36, r: 1.1, opacity: 0.7 },
  { cx: 124, cy: 84, r: 0.8, opacity: 0.5 },
  { cx: 196, cy: 28, r: 1.5, opacity: 0.85, twinkle: 'slow' },
  { cx: 268, cy: 112, r: 0.9, opacity: 0.55 },
  { cx: 342, cy: 48, r: 1.2, opacity: 0.75 },
  { cx: 418, cy: 92, r: 0.75, opacity: 0.45 },
  { cx: 492, cy: 34, r: 1.4, opacity: 0.8, twinkle: 'mid' },
  { cx: 564, cy: 132, r: 0.9, opacity: 0.5 },
  { cx: 638, cy: 56, r: 1.1, opacity: 0.65 },
  { cx: 716, cy: 98, r: 1.6, opacity: 0.9, twinkle: 'slow-delay' },
  { cx: 786, cy: 32, r: 0.85, opacity: 0.55 },
  { cx: 854, cy: 118, r: 1.2, opacity: 0.7 },
  { cx: 922, cy: 62, r: 0.9, opacity: 0.6 },
  { cx: 994, cy: 146, r: 1.3, opacity: 0.75, twinkle: 'mid-delay' },
  { cx: 1066, cy: 42, r: 1.0, opacity: 0.65 },
  { cx: 1138, cy: 126, r: 0.8, opacity: 0.5 },
  { cx: 88, cy: 192, r: 0.9, opacity: 0.45 },
  { cx: 224, cy: 214, r: 1.3, opacity: 0.65, twinkle: 'slow' },
  { cx: 386, cy: 186, r: 0.8, opacity: 0.45 },
  { cx: 534, cy: 222, r: 1.1, opacity: 0.55 },
  { cx: 682, cy: 198, r: 0.85, opacity: 0.5 },
  { cx: 828, cy: 218, r: 1.4, opacity: 0.7, twinkle: 'mid' },
  { cx: 968, cy: 196, r: 0.85, opacity: 0.45 },
  { cx: 1112, cy: 210, r: 1.1, opacity: 0.6 },
  { cx: 156, cy: 274, r: 0.75, opacity: 0.35 },
  { cx: 452, cy: 268, r: 0.9, opacity: 0.38 },
  { cx: 744, cy: 276, r: 0.8, opacity: 0.35 },
  { cx: 1028, cy: 266, r: 1.0, opacity: 0.42 },
]

let cachedDisplayTransitionSupport

function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport
  }
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedDisplayTransitionSupport
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

function isOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

function getScreenshotSrc(image) {
  return image ? `./screenshots/${image}` : ''
}

function formatWeekNumber(week) {
  return String(week).padStart(2, '0')
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)
  const gridRef = useRef(null)
  const isClosingRef = useRef(false)
  const dialogTitleId = useId()

  useEffect(() => {
    if (profile.name) {
      document.title = `${profile.name} | 웹콘텐츠 포트폴리오`
    }
  }, [])

  // Fallback for browsers without CSS scroll-driven animations (only when reduced motion is off)
  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const supportsScrollDriven = window.CSS?.supports?.(
      '(animation-timeline: view()) and (animation-range: entry)',
    )
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches

    if (supportsScrollDriven || !prefersMotion || !('IntersectionObserver' in window)) {
      return
    }

    const cards = Array.from(grid.querySelectorAll('.project-card'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )

    for (const card of cards) {
      const rect = card.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        card.setAttribute('data-reveal', 'visible')
      } else {
        card.setAttribute('data-reveal', 'pending')
        observer.observe(card)
      }
    }

    return () => {
      observer.disconnect()
      for (const card of cards) {
        card.removeAttribute('data-reveal')
      }
    }
  }, [])

  const closeDialog = useCallback(async () => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open || isClosingRef.current) return

    if (!supportsTopLayerExit()) {
      isClosingRef.current = true
      dialog.setAttribute('data-closing', '')
      const animations = dialog.getAnimations({ subtree: true })
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ])
      }
      if (!dialog.hasAttribute('data-closing')) {
        isClosingRef.current = false
        return
      }
      dialog.removeAttribute('data-closing')
      isClosingRef.current = false
    }

    if (dialog.open) {
      dialog.close()
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !selectedProject) return

    dialog.removeAttribute('data-closing')
    isClosingRef.current = false

    if (!dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault()
        closeDialog()
      }
    }

    dialog.addEventListener('cancel', handleCancel)

    let removeLightDismissFallback
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false

      const handlePointerDown = (event) => {
        pressedOutside = isOutsideDialog(event, dialog)
      }

      const handlePointerUp = (event) => {
        if (pressedOutside && isOutsideDialog(event, dialog)) {
          closeDialog()
        }
        pressedOutside = false
      }

      dialog.addEventListener('pointerdown', handlePointerDown)
      dialog.addEventListener('pointerup', handlePointerUp)

      removeLightDismissFallback = () => {
        dialog.removeEventListener('pointerdown', handlePointerDown)
        dialog.removeEventListener('pointerup', handlePointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      removeLightDismissFallback?.()
    }
  }, [closeDialog])

  const handleDialogClose = () => {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.removeAttribute('data-closing')
      dialog.returnValue = ''
    }
    isClosingRef.current = false
    setSelectedProject(null)
  }

  const projectCount = projects.length
  const weekCount = new Set(projects.map((project) => project.week)).size

  return (
    <div className="page-shell">
      <div className="ambient-backdrop" aria-hidden="true" />

      <a href="#projects-heading" className="skip-link visually-hidden">
        결과물 목록으로 바로가기
      </a>

      <header className="site-header">
        <div className="night-sky-decor" aria-hidden="true">
          <svg
            className="starfield-svg"
            viewBox="0 0 1200 320"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true"
            focusable="false"
          >
            {SKY_STARS.map((star, index) => (
              <circle
                key={index}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#f8fbff"
                opacity={star.opacity}
                className={star.twinkle ? `sky-star sky-star-${star.twinkle}` : 'sky-star'}
              />
            ))}
            <path
              className="sky-sparkle sky-star-slow"
              d="M312 68 L314 74 L320 76 L314 78 L312 84 L310 78 L304 76 L310 74 Z"
              fill="#e2f2ff"
            />
            <path
              className="sky-sparkle sky-star-mid-delay"
              d="M886 78 L887.8 83.2 L893 85 L887.8 86.8 L886 92 L884.2 86.8 L879 85 L884.2 83.2 Z"
              fill="#e9ffd0"
            />
          </svg>

          <svg
            className="crescent-moon"
            viewBox="0 0 120 120"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e8f3ff" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="moon-fill" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#fffef5" />
                <stop offset="65%" stopColor="#e6f1ff" />
                <stop offset="100%" stopColor="#c7ddff" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="56" fill="url(#moon-glow)" />
            <path
              d="M68 24 A34 34 0 1 0 94 74 A27 27 0 1 1 68 24 Z"
              fill="url(#moon-fill)"
            />
          </svg>
        </div>

        <div className="container header-content">
          <div className="editorial-bar">
            <span className="editorial-kicker">
              <span className="lime-dot" aria-hidden="true" />
              WEB CONTENTS PORTFOLIO · FALL 2026
            </span>
            {profile.github?.trim() && (
              <a
                className="github-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                <span>GitHub</span>
                <span className="visually-hidden"> 프로필 새 탭에서 열기</span>
              </a>
            )}
          </div>

          <div className="hero-layout">
            <div className="profile-copy">
              <h1 className="hero-name">
                {profile.name || '이름을 입력하세요'}
                <span className="name-accent" aria-hidden="true">
                  .
                </span>
              </h1>
              <p className="intro">
                {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
              </p>

              <ul className="interest-list" role="list" aria-label="관심 분야">
                {INTEREST_TAGS.map((tag) => (
                  <li className="interest-pill" key={tag}>
                    <span className="pill-dot" aria-hidden="true" />
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="hero-metrics" aria-label="포트폴리오 요약">
              <div className="metric-item">
                <dt className="metric-label">Projects</dt>
                <dd className="metric-value">{String(projectCount).padStart(2, '0')}</dd>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric-item">
                <dt className="metric-label">Weeks</dt>
                <dd className="metric-value">{weekCount}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <main className="site-main">
        <div className="gallery-dot-grid" aria-hidden="true" />
        <div className="container main-content">
          <section className="projects-section">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Index</p>
                <h2 id="projects-heading" tabIndex={-1}>
                  결과물 아카이브
                </h2>
              </div>
              <p className="section-subtitle">
                4주차 계산기부터 12주차 비밀번호 점검소까지, 한 학기의 기록. 카드를 누르면 배운 점을 볼 수 있어요.
              </p>
            </div>

            <div className="project-grid" ref={gridRef}>
              {projects.map((project, index) => {
                const hasUrl = Boolean(project.url?.trim())
                const hasCode = Boolean(project.code?.trim())
                const screenshotSrc = getScreenshotSrc(project.image)
                const isLcpCandidate = index < 2
                const isBelowFold = index >= 3
                const weekFormatted = formatWeekNumber(project.week)

                return (
                  <article
                    className="project-card"
                    key={project.repo || `${project.week}-${project.title}`}
                  >
                    <div className="card-media-frame">
                      {screenshotSrc && (
                        <div className="card-media-stage">
                          <img
                            className="card-media"
                            src={screenshotSrc}
                            alt={`${project.title} 실행 화면`}
                            loading={isBelowFold ? 'lazy' : undefined}
                            fetchPriority={isLcpCandidate ? 'high' : undefined}
                            decoding="async"
                          />
                        </div>
                      )}
                    </div>

                    <header className="card-header">
                      <div className="card-index-row">
                        <span className="week-index" aria-label={`${project.week}주차`}>
                          <span className="week-number" aria-hidden="true">
                            {weekFormatted}
                          </span>
                          <span className="week-unit" aria-hidden="true">
                            WEEK
                          </span>
                        </span>
                        <span className="card-cue" aria-hidden="true">
                          <svg
                            viewBox="0 0 16 16"
                            className="cue-icon"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <path
                              fill="none"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeWidth="2"
                              d="M8 3.25v9.5M3.25 8h9.5"
                            />
                          </svg>
                          <span>자세히 보기</span>
                        </span>
                      </div>

                      <h3>
                        <button
                          type="button"
                          className="card-trigger"
                          onClick={() => setSelectedProject(project)}
                        >
                          {project.title}
                        </button>
                      </h3>
                    </header>

                    <div className="card-content">
                      <p className="card-summary">{project.summary}</p>
                      {project.tools?.length > 0 && (
                        <ul className="tool-list" role="list" aria-label="사용 도구">
                          {project.tools.map((tool) => (
                            <li className="tool-tag" key={tool}>
                              {tool}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <footer className="card-footer">
                      {hasUrl ? (
                        <a
                          className="action-link action-link-primary"
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          배포 사이트
                          <span className="visually-hidden">
                            {' '}
                            ({project.title}, 새 탭에서 열림)
                          </span>
                        </a>
                      ) : (
                        <span className="status-badge">준비 중</span>
                      )}

                      {hasCode && (
                        <a
                          className="action-link action-link-secondary"
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          저장소
                          <span className="visually-hidden">
                            {' '}
                            ({project.title} GitHub 저장소, 새 탭에서 열림)
                          </span>
                        </a>
                      )}
                    </footer>
                  </article>
                )
              })}
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <span className="footer-brand">{profile.name || 'Portfolio'}</span>
            <span className="footer-sep" aria-hidden="true">
              /
            </span>
            <span>웹콘텐츠 제작 포트폴리오</span>
          </p>
          {profile.github?.trim() && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub 바로가기
              <span className="visually-hidden"> (새 탭에서 열림)</span>
            </a>
          )}
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby={dialogTitleId}
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="dialog-body">
            <div className="dialog-header">
              <div className="dialog-title-group">
                <span
                  className="week-index week-index-dialog"
                  aria-label={`${selectedProject.week}주차`}
                >
                  <span className="week-number" aria-hidden="true">
                    {formatWeekNumber(selectedProject.week)}
                  </span>
                  <span className="week-unit" aria-hidden="true">
                    WEEK
                  </span>
                </span>
                <h1 id={dialogTitleId}>{selectedProject.title}</h1>
              </div>
              <button type="button" className="dialog-close" onClick={closeDialog}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2.2"
                    d="M6 6l12 12M18 6 6 18"
                  />
                </svg>
                <span>닫기</span>
              </button>
            </div>

            {selectedProject.image && (
              <figure className="dialog-figure">
                <img
                  className="dialog-screenshot"
                  src={getScreenshotSrc(selectedProject.image)}
                  alt={`${selectedProject.title} 전체 화면`}
                  decoding="async"
                />
              </figure>
            )}

            <div className="dialog-details">
              <p className="dialog-summary">{selectedProject.summary}</p>

              {selectedProject.learned && (
                <div className="learned-box">
                  <h2>배운 점</h2>
                  <p>{selectedProject.learned}</p>
                </div>
              )}

              {selectedProject.tools?.length > 0 && (
                <div className="dialog-tools">
                  <h2>사용 도구</h2>
                  <ul className="tool-list" role="list">
                    {selectedProject.tools.map((tool) => (
                      <li className="tool-tag" key={tool}>
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="dialog-actions">
                {selectedProject.url?.trim() ? (
                  <a
                    className="action-link action-link-primary"
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    배포 사이트 열기
                    <span className="visually-hidden">
                      {' '}
                      ({selectedProject.title}, 새 탭에서 열림)
                    </span>
                  </a>
                ) : (
                  <span className="status-badge">준비 중</span>
                )}

                {selectedProject.code?.trim() && (
                  <a
                    className="action-link action-link-secondary"
                    href={selectedProject.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub 저장소 보기
                    <span className="visually-hidden">
                      {' '}
                      ({selectedProject.title}, 새 탭에서 열림)
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
