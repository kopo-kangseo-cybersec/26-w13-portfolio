import { useEffect, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'
import { closeTopLayer, isPointerOutsideDialog } from './utils/dialogHelpers.js'

function ProjectScreenshot({ image, title, week, repo, priority }) {
  const [hasError, setHasError] = useState(false)

  if (!image || hasError) {
    return (
      <div className="media-fallback" aria-hidden="true">
        <span className="media-fallback-week">WEEK {String(week).padStart(2, '0')}</span>
        <strong className="media-fallback-title">{title}</strong>
        <code className="media-fallback-repo">{repo}</code>
      </div>
    )
  }

  const src = `./screenshots/${encodeURIComponent(image)}`
  const imgProps =
    priority === 'high'
      ? { fetchPriority: 'high' }
      : priority === 'modal'
        ? { fetchPriority: 'low', loading: 'lazy' }
        : { loading: 'lazy' }

  return (
    <img
      src={src}
      alt={`${title} 실행 화면 스크린샷`}
      width={1600}
      height={1000}
      decoding="async"
      onError={() => setHasError(true)}
      {...imgProps}
    />
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const shouldOpenModalRef = useRef(false)

  const displayName = profile.name?.trim() || '웹콘텐츠 제작 포트폴리오'
  const displayIntro =
    profile.intro?.trim() ||
    '주차별 실습으로 직접 설계하고 배포한 웹 프로젝트와 배운 점 회고를 모았습니다.'
  const githubUrl = profile.github?.trim()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !shouldOpenModalRef.current || !selectedProject) return

    shouldOpenModalRef.current = false
    dialog.removeAttribute('data-closing')
    if (!dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  function openProjectDialog(project) {
    shouldOpenModalRef.current = true
    if (selectedProject?.repo === project.repo && dialogRef.current && !dialogRef.current.open) {
      shouldOpenModalRef.current = false
      dialogRef.current.removeAttribute('data-closing')
      dialogRef.current.showModal()
      return
    }
    setSelectedProject(project)
  }

  function handleRequestClose() {
    closeTopLayer(dialogRef.current)
  }

  function handleDialogCancel(event) {
    event.preventDefault()
    closeTopLayer(dialogRef.current)
  }

  function handleDialogClose() {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.returnValue = ''
      dialog.removeAttribute('data-closing')
    }
  }

  function handleDialogPointerDown(event) {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    pressedOutsideRef.current = isPointerOutsideDialog(event.nativeEvent, dialog)
  }

  function handleDialogPointerUp(event) {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    if (pressedOutsideRef.current && isPointerOutsideDialog(event.nativeEvent, dialog)) {
      closeTopLayer(dialog)
    }
    pressedOutsideRef.current = false
  }

  return (
    <>
      <a href="#gallery-heading" className="skip-link visually-hidden">
        프로젝트 갤러리로 건너뛰기
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <div className="header-meta">
            <span className="course-pill">사이버보안과 · 웹콘텐츠 제작</span>
            <span className="count-pill">총 {projects.length}개 프로젝트</span>
          </div>
          <h1>{displayName}</h1>
          <p className="site-intro">{displayIntro}</p>
          {githubUrl && (
            <p className="profile-links">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link"
              >
                GitHub 프로필 방문하기
              </a>
            </p>
          )}
        </div>
      </header>

      <main className="container site-main">
        <section aria-labelledby="gallery-heading">
          <div className="section-heading-row">
            <h2 id="gallery-heading" tabIndex={-1}>
              프로젝트 갤러리
            </h2>
            <p className="section-note">카드를 선택하면 상세 회고와 사용 도구를 볼 수 있습니다.</p>
          </div>

          <ul className="gallery" role="list">
            {projects.map((project, index) => (
              <li
                key={project.repo}
                className={index >= 6 ? 'gallery-item gallery-item--deferred' : 'gallery-item'}
              >
                <article className="card">
                  <ProjectScreenshot
                    key={project.image || project.repo}
                    image={project.image}
                    title={project.title}
                    week={project.week}
                    repo={project.repo}
                    priority={index < 2 ? 'high' : 'lazy'}
                  />

                  <header className="card-header">
                    <span className="week-badge">{project.week}주차</span>
                    <h3>
                      <button
                        type="button"
                        className="card-trigger"
                        onClick={() => openProjectDialog(project)}
                      >
                        {project.title}
                        <span className="visually-hidden"> 자세한 회고 보기</span>
                      </button>
                    </h3>
                  </header>

                  <div className="card-content">
                    <p className="card-summary">{project.summary}</p>
                    {project.learned && (
                      <p className="card-learned">
                        <strong>배운 점</strong> {project.learned}
                      </p>
                    )}
                    {project.tools?.length > 0 && (
                      <ul className="tool-list" role="list" aria-label={`${project.title} 사용 도구`}>
                        {project.tools.map((tool) => (
                          <li key={tool} className="tool-chip">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <footer className="card-footer">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-action card-action--primary"
                      >
                        배포 사이트<span className="visually-hidden"> ({project.title})</span>
                      </a>
                    ) : (
                      <span className="card-action card-action--pending">준비 중</span>
                    )}
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-action"
                      >
                        GitHub 코드<span className="visually-hidden"> ({project.title})</span>
                      </a>
                    )}
                    <span className="card-hint" aria-hidden="true">
                      회고 보기 →
                    </span>
                  </footer>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>{displayName} · 주차별 웹 프로젝트 아카이브</p>
          <p className="footer-sub">키보드 Tab으로 모든 카드와 링크를 탐색할 수 있습니다.</p>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="reflection-dialog"
        aria-labelledby="dialog-title"
        closedby="any"
        onCancel={handleDialogCancel}
        onClose={handleDialogClose}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
      >
        {selectedProject && (
          <div className="dialog-surface" key={selectedProject.repo}>
            <header className="dialog-header">
              <div className="dialog-title-group">
                <span className="week-badge">{selectedProject.week}주차 회고</span>
                <h1 id="dialog-title">{selectedProject.title}</h1>
              </div>
              <button
                type="button"
                className="dialog-close-btn"
                onClick={handleRequestClose}
                autoFocus
              >
                닫기
              </button>
            </header>

            <div className="dialog-body">
              <div className="dialog-media">
                <ProjectScreenshot
                  key={`modal-${selectedProject.image || selectedProject.repo}`}
                  image={selectedProject.image}
                  title={selectedProject.title}
                  week={selectedProject.week}
                  repo={selectedProject.repo}
                  priority="modal"
                />
              </div>

              <dl className="dialog-details">
                <div className="dialog-detail-block">
                  <dt>프로젝트 요약</dt>
                  <dd>{selectedProject.summary}</dd>
                </div>
                <div className="dialog-detail-block dialog-detail-block--highlight">
                  <dt>배운 점과 회고</dt>
                  <dd>{selectedProject.learned}</dd>
                </div>
                <div className="dialog-detail-block">
                  <dt>저장소 이름</dt>
                  <dd>
                    <code>{selectedProject.repo}</code>
                  </dd>
                </div>
              </dl>

              {selectedProject.tools?.length > 0 && (
                <div className="dialog-tools">
                  <h2>사용 기술 및 도구</h2>
                  <ul className="tool-list" role="list">
                    {selectedProject.tools.map((tool) => (
                      <li key={tool} className="tool-chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <footer className="dialog-footer">
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dialog-link dialog-link--primary"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="card-action card-action--pending">배포 준비 중</span>
              )}
              {selectedProject.code && (
                <a
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dialog-link"
                >
                  GitHub 저장소 보기
                </a>
              )}
            </footer>
          </div>
        )}
      </dialog>
    </>
  )
}

export default App
