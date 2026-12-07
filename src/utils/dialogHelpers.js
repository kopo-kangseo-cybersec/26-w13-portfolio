let supportsDisplayTransition

/**
 * Probe whether discrete transitions on `display` actually keep the element visible
 * during exit (Firefox parses `allow-discrete` without delaying `display: none`).
 */
export function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }

  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  const before = getComputedStyle(probe).display
  probe.style.display = 'none'
  supportsDisplayTransition = Boolean(before) && getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransition
}

/**
 * Check whether the browser supports native CSS top-layer exit transitions.
 */
export function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

/**
 * Close a modal `<dialog>` while preserving exit animations across browsers.
 * @param {HTMLDialogElement | null} dialog
 */
export async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '')
    const animations = dialog.getAnimations({ subtree: true })
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((anim) => anim.finished)),
        new Promise((resolve) => setTimeout(resolve, 1000)),
      ])
    }
    if (!dialog.hasAttribute('data-closing')) return
    dialog.removeAttribute('data-closing')
  }

  if (dialog.open) {
    dialog.close()
  }
}

/**
 * Check whether a pointer event occurred outside the dialog's visible box.
 * Used as a progressive-enhancement fallback where `closedby="any"` is unsupported.
 * @param {PointerEvent} event
 * @param {HTMLDialogElement} dialog
 */
export function isPointerOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}
