import { useCallback, useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import WhatsAppLogo from "@/components/ui/WhatsAppLogo"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"
import { HERO_SLIDES } from "@/data/menu"
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion"

const SLIDE_INTERVAL = 2000
const SLIDE_COUNT = HERO_SLIDES.length

const WHATSAPP_BUTTON =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] border border-espresso/75 bg-transparent px-5 py-2.5 text-sm font-bold text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:border-espresso hover:bg-espresso hover:text-cream hover:shadow-[0_14px_26px_-14px_rgba(50,23,15,0.65)] active:translate-y-0 active:scale-[0.98]"

const CAROUSEL_CONTROL =
  "grid place-items-center rounded-full border border-cream/25 bg-coffee/45 text-cream backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cream hover:bg-cream hover:text-espresso active:scale-95"

export default function HeroSection({ onOpenCart }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)
  const [userPaused, setUserPaused] = useState(() => prefersReducedMotion)
  const [isHovered, setIsHovered] = useState(false)
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false)
  const touchStartXRef = useRef(null)

  const slide = HERO_SLIDES[activeSlide]
  const isPaused = userPaused || isHovered || isKeyboardFocused

  useEffect(() => {
    if (prefersReducedMotion) setUserPaused(true)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (isPaused) return undefined

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % SLIDE_COUNT)
    }, SLIDE_INTERVAL)

    return () => window.clearTimeout(timer)
  }, [activeSlide, isPaused])

  const showSlide = useCallback((step) => {
    setActiveSlide((current) => (current + step + SLIDE_COUNT) % SLIDE_COUNT)
  }, [])

  function handlePointerEnter(event) {
    if (event.pointerType === "mouse") setIsHovered(true)
  }

  function handlePointerLeave(event) {
    if (event.pointerType === "mouse") setIsHovered(false)
  }

  function handleFocus(event) {
    const target = event.target
    if (target.dataset.carouselToggle === "true") return
    if (target.matches?.(":focus-visible")) setIsKeyboardFocused(true)
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsKeyboardFocused(false)
  }

  function togglePaused() {
    setIsKeyboardFocused(false)
    if (userPaused) {
      setIsHovered(false)
      setUserPaused(false)
    } else {
      setUserPaused(true)
    }
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      showSlide(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      showSlide(1)
    }
  }

  function handleTouchStart(event) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(event) {
    const startX = touchStartXRef.current
    touchStartXRef.current = null
    if (startX === null) return

    const endX = event.changedTouches[0]?.clientX
    if (endX === undefined) return

    const delta = endX - startX
    if (Math.abs(delta) > 40) showSlide(delta < 0 ? 1 : -1)
  }

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative grid overflow-hidden bg-cream lg:min-h-155 lg:grid-cols-[46%_54%]">
      <div className="relative flex flex-col justify-center overflow-hidden px-6 py-12 sm:px-12 md:py-16 lg:pr-7 lg:pl-[max(3rem,calc((100vw-1192px)/2))]">
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-20 -right-14 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(213,185,154,0.42),rgba(213,185,154,0)_68%)]"
        />
        <div
          aria-hidden="true"
          className="animate-float-alt pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(183,122,69,0.16),rgba(183,122,69,0)_70%)]"
        />

        <div className="relative before:absolute before:-left-5 before:top-1 before:h-[calc(100%-0.25rem)] before:w-px before:bg-caramel/35 before:content-[''] sm:before:-left-8">
          <p
            className="hero-enter flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.19em] text-spice"
            style={{ "--enter-delay": "60ms" }}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-beige/45 text-spice transition-transform duration-500 hover:scale-110 hover:rotate-12">
              <Icon name="pin" size={17} />
            </span>
            {SITE_INFO.neighborhood}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.65rem,8vw,5.35rem)] leading-[1.025] font-medium tracking-[-0.052em] lg:text-[clamp(3.3rem,5.4vw,5.65rem)]"
          >
            <span className="hero-line block" style={{ "--enter-delay": "150ms" }}>
              Good Coffee.
            </span>{" "}
            <span className="hero-line block" style={{ "--enter-delay": "240ms" }}>
              Great Food.
            </span>{" "}
            <span className="hero-line block" style={{ "--enter-delay": "330ms" }}>
              <em className="text-spice">Better Moments.</em>
            </span>
          </h1>

          <p
            className="hero-enter mt-6 max-w-100 text-base leading-[1.7] text-muted"
            style={{ "--enter-delay": "430ms" }}
          >
            From your favourite coffee to delicious bites and irresistible desserts, discover moments worth savouring at{" "}
            {SITE_INFO.name}.
          </p>

          <div className="hero-enter mt-7 flex flex-wrap gap-3" style={{ "--enter-delay": "540ms" }}>
            <Link to="/menu" className={UI_CLASSES.solidButton}>
              Explore Our Menu
              <Icon name="arrow" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button type="button" onClick={onOpenCart} className={WHATSAPP_BUTTON}>
              <WhatsAppLogo className="h-4.75 w-4.75 text-[#25D366] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>

      <figure
        role="region"
        aria-roledescription="carousel"
        aria-label="Café highlights"
        className="hero-enter group/hero relative flex min-w-0 flex-col overflow-hidden bg-espresso text-cream"
        style={{ "--enter-delay": "200ms" }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative aspect-5/4 overflow-hidden sm:aspect-video lg:aspect-auto lg:min-h-155 lg:flex-1">
          {HERO_SLIDES.map((item, index) => {
            const isActive = index === activeSlide

            return (
              <div
                key={item.file}
                aria-hidden={!isActive}
                className={`hero-slide absolute inset-0 transition-[opacity,transform] duration-900 ease-out ${
                  isActive ? "is-active z-10 scale-100 opacity-100" : "z-0 scale-[1.02] opacity-0"
                }`}
              >
                <Photo
                  file={item.file}
                  alt={isActive ? item.alt : ""}
                  priority={index === 0}
                  loading="eager"
                  className={`hero-slide-media h-full w-full ${item.position}`}
                />
              </div>
            )
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-coffee/60 via-coffee/0 to-coffee/15"
          />
          <div
            aria-hidden="true"
            className="hero-image-sheen pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-linear-to-r from-transparent via-cream/10 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-4 sm:p-6">
            <span
              key={`tag-${activeSlide}`}
              className="animate-caption-in inline-flex items-center gap-2 rounded-full border border-cream/20 bg-coffee/55 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur-md"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-caramel" />
              {slide.tag}
            </span>

            <button
              type="button"
              data-carousel-toggle="true"
              onClick={togglePaused}
              aria-label={userPaused ? "Play photo slideshow" : "Pause photo slideshow"}
              className={`${CAROUSEL_CONTROL} pointer-events-auto h-10 w-10`}
            >
              <Icon name={userPaused ? "play" : "pause"} size={15} strokeWidth={2} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => showSlide(-1)}
            aria-label="Previous photo"
            className={`${CAROUSEL_CONTROL} absolute top-1/2 left-3 z-20 h-10 w-10 -translate-y-1/2 sm:left-5 sm:h-11 sm:w-11`}
          >
            <Icon name="chevronLeft" size={19} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => showSlide(1)}
            aria-label="Next photo"
            className={`${CAROUSEL_CONTROL} absolute top-1/2 right-3 z-20 h-10 w-10 -translate-y-1/2 sm:right-5 sm:h-11 sm:w-11`}
          >
            <Icon name="chevronRight" size={19} strokeWidth={1.8} />
          </button>
        </div>

        <figcaption className="relative z-20 flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-beige/35 bg-espresso px-5 py-3 text-sm sm:px-8">
          <span className="flex min-w-0 items-center gap-2.5 font-semibold">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-beige/10 text-beige transition-transform duration-500 group-hover/hero:rotate-90">
              <Icon name="sparkle" size={15} />
            </span>
            <span key={`title-${activeSlide}`} className="animate-caption-in truncate">
              {slide.title}
            </span>
          </span>

          <span className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold tabular-nums text-beige/80 sm:inline">
              {String(activeSlide + 1).padStart(2, "0")} / {String(SLIDE_COUNT).padStart(2, "0")}
            </span>
            <span role="group" aria-label="Choose a photo" className="flex items-center gap-1">
              {HERO_SLIDES.map((item, index) => (
                <button
                  key={item.file}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show photo ${index + 1}: ${item.title}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  className="group/dot grid h-6 place-items-center px-0.5"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      index === activeSlide ? "w-7 bg-caramel" : "w-3 bg-cream/30 group-hover/dot:bg-cream/70"
                    }`}
                  />
                </button>
              ))}
            </span>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}
