import { useRef, useState } from "react"
import Icon from "@/components/ui/Icon"
import SectionLabel from "@/components/ui/SectionLabel"
import { MENU_ITEMS } from "@/data/menu"
import { formatCurrency } from "@/utils/formatters"

const INITIAL_ORDER = [
  "bean-1",
  "bean-2",
  "bean-3",
  "bean-4",
  "cup",
  "stamp",
  "polaroid-pizza",
  "polaroid-choco",
  "polaroid-brownie",
]

const POLAROID_CARDS = [
  {
    id: "polaroid-choco",
    title: "Cold Choco Crunch",
    tag: "Cold Coffee",
    category: "Cold Coffee",
    file: "choco.webp",
    anchorClass: "left-[4%] top-[16%] sm:left-[6%] sm:top-[15%]",
    tiltClass: "-rotate-6 group-hover:rotate-[-2deg]",
    floatClass: "animate-float-slow",
  },
  {
    id: "polaroid-pizza",
    title: "Mushroom Pizza",
    tag: "Fresh Baked",
    category: "Pizza",
    file: "pizza.jpg",
    anchorClass: "right-[5%] top-[15%] sm:right-[7%] sm:top-[14%]",
    tiltClass: "rotate-6 group-hover:rotate-[2deg]",
    floatClass: "animate-float-alt",
  },
  {
    id: "polaroid-brownie",
    title: "Sizzling Brownie",
    tag: "Desserts",
    category: "Desserts",
    file: "brownie.jpg",
    anchorClass: "left-[32%] top-[43%] sm:left-[35%] sm:top-[41%]",
    tiltClass: "rotate-2 group-hover:rotate-0",
    floatClass: "animate-float-slow",
  },
]

const BEAN_ITEMS = [
  { id: "bean-1", anchorClass: "left-[46%] top-[13%]", rotate: "rotate-12", size: 28, altFloat: false },
  { id: "bean-2", anchorClass: "left-[16%] top-[53%]", rotate: "-rotate-45", size: 24, altFloat: true },
  { id: "bean-3", anchorClass: "right-[14%] top-[52%]", rotate: "rotate-45", size: 26, altFloat: false },
  { id: "bean-4", anchorClass: "left-[66%] bottom-[13%]", rotate: "-rotate-12", size: 22, altFloat: true },
]

function CoffeeBeanSvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <ellipse cx="16" cy="16" rx="11" ry="14" fill="#4B2418" stroke="#261009" strokeWidth="1.5" />
      <ellipse cx="13" cy="12" rx="4.5" ry="7" fill="#6B3725" opacity="0.45" />
      <path
        d="M16 3.5C13.5 9.5 18.5 14.5 16.2 21C15.4 23.3 14.8 25.8 15.8 28.5"
        stroke="#220F09"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SteamingCupSvg() {
  return (
    <div className="relative flex flex-col items-center">
      <svg width="82" height="82" viewBox="0 0 88 88" fill="none" aria-hidden="true">
        <path
          d="M32 23c0-4 3-5 3-9M44 21c0-4 3-5 3-9M56 23c0-4 3-5 3-9"
          stroke="#884C28"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-steam"
        />
        <ellipse cx="44" cy="70" rx="28" ry="6.5" fill="#E8D7C3" stroke="#B77A45" strokeWidth="1.5" />
        <path
          d="M24 35h36v18c0 9.9-8.1 17-18 17s-18-7.1-18-17V35Z"
          fill="#FBF6EE"
          stroke="#32170F"
          strokeWidth="2"
        />
        <path
          d="M60 40h5.5a6.5 6.5 0 0 1 0 13H60"
          stroke="#32170F"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx="42" cy="35" rx="18" ry="4.5" fill="#4E2618" stroke="#32170F" strokeWidth="1.8" />
        <ellipse cx="42" cy="35.3" rx="11" ry="2.2" fill="#B77A45" opacity="0.55" />
      </svg>
    </div>
  )
}

export default function MenuHeroStage({
  itemCount,
  subtotal,
  onOpenCart,
  onOpenPrintedMenu,
  onSelectCategory,
}) {
  const boardRef = useRef(null)
  const dragSessionRef = useRef(null)

  const [offsets, setOffsets] = useState({})
  const [zOrder, setZOrder] = useState(INITIAL_ORDER)
  const [draggingId, setDraggingId] = useState(null)
  const [spotlight, setSpotlight] = useState({ x: 52, y: 48 })

  const hasMoved = Object.values(offsets).some((pos) => pos.x !== 0 || pos.y !== 0)

  function bringToFront(id) {
    setZOrder((prev) => [...prev.filter((item) => item !== id), id])
  }

  function handlePointerDown(event, id) {
    if (event.pointerType === "mouse" && event.button !== 0) return
    event.stopPropagation()

    const board = boardRef.current
    if (!board) return

    const element = event.currentTarget
    element.setPointerCapture(event.pointerId)

    const boardRect = board.getBoundingClientRect()
    const elRect = element.getBoundingClientRect()
    const currentOffset = offsets[id] ?? { x: 0, y: 0 }

    const baseLeft = elRect.left - currentOffset.x
    const baseTop = elRect.top - currentOffset.y
    const baseRight = elRect.right - currentOffset.x
    const baseBottom = elRect.bottom - currentOffset.y

    dragSessionRef.current = {
      id,
      startX: event.clientX,
      startY: event.clientY,
      originX: currentOffset.x,
      originY: currentOffset.y,
      minX: boardRect.left + 8 - baseLeft,
      maxX: boardRect.right - 8 - baseRight,
      minY: boardRect.top + 42 - baseTop,
      maxY: boardRect.bottom - 8 - baseBottom,
      movedDistance: 0,
    }

    bringToFront(id)
    setDraggingId(id)
  }

  function handlePointerMove(event, id) {
    const session = dragSessionRef.current
    if (!session || session.id !== id) return

    const dx = event.clientX - session.startX
    const dy = event.clientY - session.startY
    session.movedDistance = Math.max(session.movedDistance, Math.hypot(dx, dy))

    const clampedX = Math.max(session.minX, Math.min(session.maxX, session.originX + dx))
    const clampedY = Math.max(session.minY, Math.min(session.maxY, session.originY + dy))

    setOffsets((prev) => ({
      ...prev,
      [id]: { x: clampedX, y: clampedY },
    }))
  }

  function handlePointerEnd(event, id, categoryTarget) {
    const session = dragSessionRef.current
    if (!session || session.id !== id) return

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    const wasTap = session.movedDistance < 6
    dragSessionRef.current = null
    setDraggingId(null)

    if (wasTap && categoryTarget) {
      onSelectCategory(categoryTarget)
      document.getElementById("menu-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  function handleBoardPointerMove(event) {
    const board = boardRef.current
    if (!board) return
    const rect = board.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpotlight({
      x: Math.max(10, Math.min(90, x)),
      y: Math.max(10, Math.min(90, y)),
    })
  }

  function handleResetBoard() {
    setOffsets({})
    setZOrder(INITIAL_ORDER)
  }

  function getZIndex(id) {
    const idx = zOrder.indexOf(id)
    return 10 + (idx === -1 ? 0 : idx)
  }

  return (
    <section
      aria-labelledby="menu-page-heading"
      className="relative overflow-hidden border-b border-beige/70 bg-gradient-to-b from-paper via-cream/75 to-cream py-10 md:py-14"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-6 md:px-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:px-16">
        <div>
          <SectionLabel className="text-spice">From our kitchen &amp; counter</SectionLabel>

          <h1
            id="menu-page-heading"
            className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.03] font-medium tracking-[-0.045em] text-espresso"
          >
            Crafted Fresh.
            <br />
            <em className="text-spice">Our Menu.</em>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            From crispy wok plates and buttery pav bhaji to signature cold coffees and warm brownies — curate your
            favourites and send your order straight to our Viman Nagar counter.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3d5f2c]/30 bg-paper px-3 py-1.5 text-[#325122]">
              <span aria-hidden="true" className="grid h-3 w-3 place-items-center border border-[#3d5f2c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3d5f2c]" />
              </span>
              100% Pure Veg
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-paper px-3 py-1.5 text-espresso">
              <Icon name="cup" size={14} className="text-spice" />
              {MENU_ITEMS.length} Crafted Items
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-paper px-3 py-1.5 text-muted">
              5% GST where applicable
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-espresso px-5 py-2.5 text-sm font-bold text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-spice hover:shadow-md active:scale-95"
            >
              <Icon name="bag" size={17} />
              <span>View Cart ({itemCount})</span>
              {itemCount > 0 && (
                <>
                  <span aria-hidden="true" className="text-beige">
                    ·
                  </span>
                  <span className="text-beige">{formatCurrency(subtotal)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenPrintedMenu}
              className="group inline-flex min-h-12 items-center gap-2 rounded-lg border border-caramel/75 bg-paper px-5 py-2.5 text-sm font-bold text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-espresso hover:bg-cream active:scale-95"
            >
              <Icon name="book" size={17} className="text-spice transition-transform duration-200 group-hover:scale-110" />
              View Printed Menu
            </button>
          </div>
        </div>

        <div
          ref={boardRef}
          onPointerMove={handleBoardPointerMove}
          aria-label="Interactive café table with moveable signature cards and coffee tokens"
          className="relative h-[320px] overflow-hidden rounded-2xl border border-beige bg-[#f7ecdc] shadow-[inset_0_2px_22px_rgba(50,23,15,0.06)] select-none sm:h-[370px]"
          style={{
            backgroundImage: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(183, 122, 69, 0.16), transparent 52%), radial-gradient(rgba(136, 76, 40, 0.14) 1px, transparent 1px)`,
            backgroundSize: "100% 100%, 20px 20px",
          }}
        >
          <div className="pointer-events-none absolute inset-x-3 top-3 z-40 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-beige/90 bg-paper/90 px-3 py-1 text-[11px] font-bold tracking-wide text-muted shadow-xs backdrop-blur-xs">
              <Icon name="move" size={13} className="text-spice" />
              Café Table · Drag &amp; arrange
            </span>

            <button
              type="button"
              onClick={handleResetBoard}
              disabled={!hasMoved}
              className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all ${
                hasMoved
                  ? "border-espresso bg-espresso text-cream shadow-sm hover:bg-spice"
                  : "border-beige/70 bg-paper/75 text-muted/65 opacity-70"
              }`}
            >
              <Icon name="refresh" size={12} />
              Reset
            </button>
          </div>

          {BEAN_ITEMS.map(({ id, anchorClass, rotate, size, altFloat }) => {
            const pos = offsets[id] ?? { x: 0, y: 0 }
            const isDragging = draggingId === id
            return (
              <div
                key={id}
                aria-hidden="true"
                onPointerDown={(e) => handlePointerDown(e, id)}
                onPointerMove={(e) => handlePointerMove(e, id)}
                onPointerUp={(e) => handlePointerEnd(e, id)}
                onPointerCancel={(e) => handlePointerEnd(e, id)}
                style={{
                  transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
                  zIndex: getZIndex(id),
                  touchAction: "none",
                }}
                className={`absolute ${anchorClass} ${
                  isDragging
                    ? "cursor-grabbing scale-115 drop-shadow-xl"
                    : "cursor-grab transition-transform duration-200 hover:scale-110"
                }`}
              >
                <div className={`${isDragging ? "" : altFloat ? "animate-float-alt" : "animate-float-slow"} ${rotate}`}>
                  <CoffeeBeanSvg size={size} />
                </div>
              </div>
            )
          })}

          <div
            aria-hidden="true"
            onPointerDown={(e) => handlePointerDown(e, "cup")}
            onPointerMove={(e) => handlePointerMove(e, "cup")}
            onPointerUp={(e) => handlePointerEnd(e, "cup")}
            onPointerCancel={(e) => handlePointerEnd(e, "cup")}
            style={{
              transform: `translate3d(${(offsets.cup ?? { x: 0 }).x}px, ${(offsets.cup ?? { y: 0 }).y}px, 0)`,
              zIndex: getZIndex("cup"),
              touchAction: "none",
            }}
            className={`absolute bottom-[7%] left-[6%] sm:bottom-[9%] sm:left-[8%] ${
              draggingId === "cup"
                ? "cursor-grabbing scale-105 drop-shadow-2xl"
                : "cursor-grab drop-shadow-md transition-transform duration-200 hover:scale-105"
            }`}
          >
            <div className={draggingId === "cup" ? "" : "animate-float-slow"}>
              <SteamingCupSvg />
            </div>
          </div>

          <div
            aria-hidden="true"
            onPointerDown={(e) => handlePointerDown(e, "stamp")}
            onPointerMove={(e) => handlePointerMove(e, "stamp")}
            onPointerUp={(e) => handlePointerEnd(e, "stamp")}
            onPointerCancel={(e) => handlePointerEnd(e, "stamp")}
            style={{
              transform: `translate3d(${(offsets.stamp ?? { x: 0 }).x}px, ${(offsets.stamp ?? { y: 0 }).y}px, 0)`,
              zIndex: getZIndex("stamp"),
              touchAction: "none",
            }}
            className={`group absolute right-[7%] bottom-[9%] sm:right-[9%] sm:bottom-[10%] ${
              draggingId === "stamp"
                ? "cursor-grabbing scale-105 drop-shadow-xl"
                : "cursor-grab transition-transform duration-300 hover:scale-105"
            }`}
          >
            <div className="grid h-22 w-22 place-items-center rounded-full border-2 border-dashed border-spice/65 bg-paper/95 p-1.5 text-center shadow-sm transition-transform duration-500 group-hover:rotate-12 sm:h-24 sm:w-24">
              <div className="grid h-full w-full place-content-center rounded-full border border-caramel/60 px-1">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-spice">Viman Nagar</span>
                <span className="mt-0.5 font-display text-xs font-bold leading-tight text-espresso">Est. 2020</span>
                <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-widest text-muted">Pune</span>
              </div>
            </div>
          </div>

          {POLAROID_CARDS.map(({ id, title, tag, category, file, anchorClass, tiltClass, floatClass }) => {
            const pos = offsets[id] ?? { x: 0, y: 0 }
            const isDragging = draggingId === id
            return (
              <div
                key={id}
                role="button"
                tabIndex={0}
                aria-label={`${title} (${tag}). Click to jump to ${category}, or drag to move.`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onSelectCategory(category)
                    document.getElementById("menu-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                }}
                onPointerDown={(e) => handlePointerDown(e, id)}
                onPointerMove={(e) => handlePointerMove(e, id)}
                onPointerUp={(e) => handlePointerEnd(e, id, category)}
                onPointerCancel={(e) => handlePointerEnd(e, id)}
                style={{
                  transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
                  zIndex: getZIndex(id),
                  touchAction: "none",
                }}
                className={`group absolute ${anchorClass} ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div
                  className={`w-[122px] rounded-lg border border-beige/90 bg-paper p-1.5 pb-2.5 transition-all duration-300 sm:w-[144px] sm:p-2 sm:pb-3 ${tiltClass} ${
                    isDragging
                      ? "scale-105 rotate-0 shadow-2xl ring-2 ring-caramel/50"
                      : `${floatClass} shadow-[0_12px_26px_-10px_rgba(50,23,15,0.28)] group-hover:scale-105 group-hover:shadow-[0_18px_32px_-12px_rgba(50,23,15,0.34)]`
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-espresso">
                    <img
                      src={`/cafe/${file}`}
                      alt=""
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                  </div>
                  <p className="mt-1.5 truncate font-display text-xs font-semibold text-espresso sm:text-[13px]">
                    {title}
                  </p>
                  <div className="mt-0.5 flex items-center justify-between gap-1 text-[10px] font-bold text-spice">
                    <span className="truncate uppercase tracking-wider">{tag}</span>
                    <Icon
                      name="arrow"
                      size={11}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
