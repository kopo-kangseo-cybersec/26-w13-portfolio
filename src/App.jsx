import { useState } from 'react'
import { profile, projects } from './data/projects.js'

function ProjectThumbnail({ image, title, week, priority }) {
  const [hasError, setHasError] = useState(false)
  const src = image ? `./screenshots/${image}` : ''

  if (!src || hasError) {
    return (
      <div className="project-media project-media--empty" aria-hidden="true">
        <span className="media-week">{week}주차</span>
        <span className="media-label">{title}</span>
      </div>
    )
  }

  return (
    <img
      className="project-media"
      src={src}
      alt={`${title} 실행 화면 스크린샷`}
      width={640}
      height={400}
      decoding="async"
      loading={priority ? undefined : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setHasError(true)}
    />
  )
}

function App() {
  const readyCount = projects.filter((p) => Boolean(p.url?.trim())).length

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 바로가기
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <p className="eyebrow">웹콘텐츠 제작 · 한 학기 포트폴리오</p>
          <h1>{profile.name || '이름을 입력하세요'}</h1>
          <p className="intro-text">
            {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요.'}
          </p>

          <div className="header-meta">
            <span className="meta-pill">
              전체 결과물 <strong>{projects.length}개</strong>
            </span>
            <span className="meta-pill">
              배포 완료 <strong>{readyCount}개</strong>
            </span>
            {profile.github ? (
              <a
                className="meta-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub 프로필
                <span className="visually-hidden"> (새 창에서 열림)</span>
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container main-content">
        <section aria-labelledby="projects-heading">
          <div className="section-head">
            <h2 id="projects-heading">주차별 결과물 ({projects.length})</h2>
            <p className="section-desc">
              4주차부터 12주차까지 만들고 배포한 웹 결과물을 모았습니다.
            </p>
          </div>

          <ul className="project-grid" role="list">
            {projects.map((project, index) => {
              const deployUrl = project.url?.trim()
              const repoUrl = project.code?.trim()
              const summaryText = project.summary?.trim()
              const learnedText = project.learned?.trim()

              return (
                <li key={project.repo} className="project-item">
                  <article className="project-card">
                    <ProjectThumbnail
                      image={project.image?.trim()}
                      title={project.title}
                      week={project.week}
                      priority={index < 2}
                    />

                    <header className="project-header">
                      <span className="week-badge">{project.week}주차</span>
                      <h3>{project.title}</h3>
                    </header>

                    <div className="project-body">
                      <dl className="project-notes">
                        <div className="note-row">
                          <dt>한 줄 설명</dt>
                          <dd className={summaryText ? '' : 'is-placeholder'}>
                            {summaryText || '한 줄 설명이 아직 입력되지 않았습니다.'}
                          </dd>
                        </div>
                        <div className="note-row">
                          <dt>배운 점</dt>
                          <dd className={learnedText ? '' : 'is-placeholder'}>
                            {learnedText || '배운 점이 아직 입력되지 않았습니다.'}
                          </dd>
                        </div>
                      </dl>

                      {project.tools?.length > 0 ? (
                        <ul className="tool-list" aria-label={`${project.title} 사용 도구`} role="list">
                          {project.tools.map((tool) => (
                            <li key={tool} className="tool-tag">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>

                    <footer className="project-footer">
                      {deployUrl ? (
                        <a
                          className="action-btn action-btn--primary"
                          href={deployUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          배포 링크
                          <span className="visually-hidden">
                            {' '}
                            - {project.title} (새 창에서 열림)
                          </span>
                        </a>
                      ) : (
                        <span
                          className="status-badge"
                          aria-label={`${project.title} 배포 링크 준비 중`}
                        >
                          준비 중
                        </span>
                      )}

                      {repoUrl ? (
                        <a
                          className="action-btn action-btn--secondary"
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          저장소 링크
                          <span className="visually-hidden">
                            {' '}
                            - {project.title} GitHub 저장소 (새 창에서 열림)
                          </span>
                        </a>
                      ) : (
                        <span className="status-muted">저장소 준비 중</span>
                      )}
                    </footer>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            {profile.name ? `${profile.name} · ` : ''}한국폴리텍대학 강서캠퍼스 사이버보안과 「웹콘텐츠 제작」 포트폴리오
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
