import { useState } from "react"
import Icon from "@/components/ui/Icon"

export default function PrintedMenuModal({ dialogRef }) {
  const [zoomed, setZoomed] = useState(false)

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setZoomed(false)}
      onClick={handleBackdropClick}
      aria-labelledby="printed-menu-title"
      className="modal-animate m-auto max-h-[92dvh] w-[min(94vw,920px)] overflow-hidden rounded-2xl border border-beige bg-paper p-0 text-espresso shadow-2xl backdrop:bg-coffee/75 backdrop:backdrop-blur-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-beige bg-paper px-5 py-3.5 sm:px-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-spice">Counter reference</p>
          <h2 id="printed-menu-title" className="font-display text-xl font-semibold sm:text-2xl">
            Printed Café Menu
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-bold transition-colors ${
              zoomed
                ? "border-espresso bg-espresso text-cream"
                : "border-beige bg-cream text-espresso hover:border-caramel"
            }`}
          >
            <Icon name="zoom" size={15} />
            {zoomed ? "Reset zoom" : "Zoom in"}
          </button>

          <a
            href="/cafe/menu.jpg"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-beige bg-paper px-3.5 text-xs font-bold text-spice transition-colors hover:border-caramel hover:bg-cream"
          >
            Open tab <Icon name="up" size={14} />
          </a>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close printed menu preview"
            className="grid h-10 w-10 place-items-center rounded-lg border border-beige transition-colors hover:bg-cream"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
      </div>

      <div className="max-h-[calc(92dvh-76px)] overflow-auto bg-coffee/95 p-4 sm:p-6">
        <div className="flex justify-center">
          <img
            src="/cafe/menu.jpg"
            alt="Printed menu of The Coffee Concept"
            onClick={() => setZoomed((value) => !value)}
            className={`rounded-lg shadow-2xl transition-transform duration-300 ${
              zoomed
                ? "w-[145%] max-w-none cursor-zoom-out sm:w-[130%]"
                : "max-h-[75dvh] w-auto cursor-zoom-in object-contain"
            }`}
          />
        </div>
      </div>
    </dialog>
  )
}
