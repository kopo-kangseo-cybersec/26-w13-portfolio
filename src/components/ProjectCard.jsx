import { ExpandIcon, ExternalLinkIcon, GitHubIcon } from './Icons.jsx'

/**
 * 포트폴리오 개별 프로젝트 카드
 */
function ProjectCard({ project, index, onPreview }) {
  const isLcpCandidate = index === 0
  const isAboveFold = index < 3
  const screenshotSrc = project.image ? `./screenshots/${project.image}` : ''

  return (
    <li className="project-card">
      <div className="card-media">
        {screenshotSrc ? (
          <button
            type="button"
            className="card-media-button"
            onClick={() => onPreview(project)}
            aria-label={`${project.title} (${project.week}주차) 스크린샷 크게 보기`}
          >
            <img
              src={screenshotSrc}
              alt={`${project.title} 프로젝트 실행 화면`}
              width={1920}
              height={1032}
              fetchPriority={isLcpCandidate ? 'high' : undefined}
              loading={isAboveFold ? undefined : 'lazy'}
              decoding={isAboveFold ? undefined : 'async'}
            />
            <span className="card-media-hint" aria-hidden="true">
              <ExpandIcon />
              <span>크게 보기</span>
            </span>
          </button>
        ) : (
          <div className="card-media-empty">스크린샷 준비 중</div>
        )}
      </div>

      <header className="card-header">
        <div className="card-meta">
          <span className="week-badge">{project.week}주차</span>
          {Array.isArray(project.tools) && project.tools.length > 0 && (
            <ul className="tool-list" aria-label="사용 도구">
              {project.tools.map((tool) => (
                <li key={tool} className="tool-chip">
                  {tool}
                </li>
              ))}
            </ul>
          )}
        </div>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-summary">{project.summary}</p>
      </header>

      <div className="card-body">
        <div className="card-learned">
          <span className="card-learned-label">배운 점</span>
          <p className="card-learned-text">{project.learned}</p>
        </div>
      </div>

      <footer className="card-footer">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link card-link-primary"
          >
            <ExternalLinkIcon />
            <span>
              배포 사이트
              <span className="visually-hidden"> ({project.title}, 새 탭에서 열림)</span>
            </span>
          </a>
        ) : (
          <span className="card-link-disabled">배포 준비 중</span>
        )}

        {project.code ? (
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link card-link-secondary"
          >
            <GitHubIcon />
            <span>
              GitHub 코드
              <span className="visually-hidden"> ({project.title}, 새 탭에서 열림)</span>
            </span>
          </a>
        ) : (
          <span className="card-link-disabled">저장소 미등록</span>
        )}
      </footer>
    </li>
  )
}

export default ProjectCard
