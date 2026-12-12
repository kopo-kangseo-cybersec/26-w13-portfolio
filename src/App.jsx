import { useEffect, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  const closeDialog = () => {
    dialogRef.current?.close()
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      closeDialog()
    }
  }

  return (
    <main className="portfolio-page">
      <section className="portfolio-window" aria-labelledby="portfolio-title">
        <header className="window-bar">
          <div className="traffic-lights" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="window-title">
            <span className="window-title__mark" aria-hidden="true">W</span>
            <span>포트폴리오</span>
          </div>
          <span className="window-count">{projects.length}개 결과물</span>
        </header>

        <div className="portfolio-content">
          <header className="hero">
            <p className="hero__eyebrow">WEB CONTENTS · 13 WEEKS</p>
            <h1 id="portfolio-title">{profile.name}</h1>
            <p className="hero__intro">{profile.intro}</p>
          </header>

          <section className="project-section" aria-labelledby="project-heading">
            <div className="section-heading">
              <div>
                <p className="section-heading__kicker">PROJECTS</p>
                <h2 id="project-heading">배운 것을 결과물로 남겼습니다</h2>
              </div>
              <span className="section-heading__count">{projects.length}</span>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => {
                const isFirst = index === 0
                const imageWidth = project.imageWidth || 1280
                const imageHeight = project.imageHeight || 800

                return (
                  <article className="project-card" key={project.repo}>
                    <img
                      className="project-card__image"
                      src={`./screenshots/${project.image}`}
                      alt={`${project.title} 스크린샷`}
                      width={imageWidth}
                      height={imageHeight}
                      loading={isFirst ? 'eager' : 'lazy'}
                      fetchPriority={isFirst ? 'high' : undefined}
                      decoding="async"
                      draggable="false"
                    />
                    <header className="project-card__header">
                      <p className="project-card__week">{project.week}주차</p>
                      <h3>{project.title}</h3>
                    </header>
                    <p className="project-card__summary">{project.summary}</p>
                    <footer className="project-card__footer">
                      <span>{project.tools.join(' · ')}</span>
                      <span aria-hidden="true">열기 ↗</span>
                    </footer>
                    <button
                      className="project-card__action"
                      type="button"
                      aria-label={`${project.title} 자세한 회고 보기`}
                      onClick={() => setSelectedProject(project)}
                    >
                      <span className="sr-only">{project.title} 자세한 회고 보기</span>
                    </button>
                  </article>
                )
              })}
            </div>
          </section>
        </div>
      </section>

      <dialog
        className="details-dialog"
        ref={dialogRef}
        aria-labelledby="details-title"
        onClose={() => setSelectedProject(null)}
        onClick={handleBackdropClick}
      >
        {selectedProject && (
          <article className="details-dialog__content">
            <header className="details-dialog__header">
              <div>
                <p>{selectedProject.week}주차 · {selectedProject.tools.join(' · ')}</p>
                <h2 id="details-title">{selectedProject.title}</h2>
              </div>
              <button
                className="details-dialog__close"
                type="button"
                aria-label="회고 닫기"
                onClick={closeDialog}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>

            <img
              className="details-dialog__image"
              src={`./screenshots/${selectedProject.image}`}
              alt={`${selectedProject.title} 스크린샷`}
              width={selectedProject.imageWidth || 1280}
              height={selectedProject.imageHeight || 800}
              loading="eager"
              decoding="async"
            />

            <div className="details-dialog__body">
              <section>
                <p className="details-dialog__label">프로젝트 소개</p>
                <p>{selectedProject.summary}</p>
              </section>
              <section>
                <p className="details-dialog__label">자세한 회고</p>
                <p>{selectedProject.learned}</p>
              </section>
            </div>

            <footer className="details-dialog__footer">
              {selectedProject.url && (
                <a href={selectedProject.url} target="_blank" rel="noreferrer">
                  배포 사이트 열기
                </a>
              )}
              <a href={selectedProject.code} target="_blank" rel="noreferrer">
                GitHub 코드 보기
              </a>
            </footer>
          </article>
        )}
      </dialog>
    </main>
  )
}

export default App
