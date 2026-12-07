import { useEffect, useRef } from 'react'
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from './Icons.jsx'

/**
 * 네이티브 <dialog>를 이용한 프로젝트 스크린샷 상세 미리보기 모달
 */
function ScreenshotDialog({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="preview-dialog"
      closedby="any"
      aria-labelledby="preview-dialog-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {project && (
        <div className="preview-dialog-surface">
          <div className="preview-dialog-header">
            <div className="preview-dialog-title-group">
              <span className="week-badge">{project.week}주차</span>
              <h2 id="preview-dialog-title" className="preview-dialog-title">
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              className="preview-dialog-close"
              onClick={onClose}
              aria-label="미리보기 닫기"
            >
              <CloseIcon />
              <span>닫기</span>
            </button>
          </div>

          <figure className="preview-dialog-figure">
            <img
              src={`./screenshots/${project.image}`}
              alt={`${project.title} 전체 실행 화면`}
              width={1920}
              height={1032}
              loading="lazy"
              fetchPriority="low"
            />
            <figcaption className="preview-dialog-caption">
              <strong>{project.summary}</strong> — {project.learned}
            </figcaption>
          </figure>

          <div className="preview-dialog-actions">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link card-link-primary"
              >
                <ExternalLinkIcon />
                <span>
                  배포 사이트 열기
                  <span className="visually-hidden"> ({project.title}, 새 탭에서 열림)</span>
                </span>
              </a>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link card-link-secondary"
              >
                <GitHubIcon />
                <span>
                  GitHub 저장소 보기
                  <span className="visually-hidden"> ({project.title}, 새 탭에서 열림)</span>
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ScreenshotDialog
