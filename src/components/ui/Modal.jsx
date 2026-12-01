import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons'

/**
 * Modal com <dialog> nativo: o navegador cuida do foco preso e do Esc.
 * Ao fechar, o foco volta para quem abriu.
 */
export default function Modal({ open, onClose, title, closeLabel, children, wide = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        // clique no fundo escurecido fecha
        if (e.target === ref.current) onClose()
      }}
      className={`m-auto max-h-[90dvh] overflow-hidden rounded-[var(--radius-card)] border border-line bg-space-900 p-0 text-ink shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm`}
      style={{ width: `min(100% - 2rem, ${wide ? '56rem' : '32rem'})` }}
    >
      {open && (
        <div className="flex max-h-[90dvh] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <h2 id="modal-title" className="font-display text-lg font-semibold">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="rounded-full p-2 text-muted hover:bg-white/5 hover:text-ink"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="overflow-auto p-5">{children}</div>
        </div>
      )}
    </dialog>
  )
}
