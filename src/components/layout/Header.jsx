import { useRef, useState } from "react"
import { NavLink } from "react-router-dom"
import Brand from "@/components/ui/Brand"
import Icon from "@/components/ui/Icon"
import { NAV_LINKS, UI_CLASSES } from "@/constants/cafe"

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuToggleRef = useRef(null)

  function handleMobileKeyDown(event) {
    if (event.key === "Escape") {
      setMobileOpen(false)
      menuToggleRef.current?.focus()
    }
  }

  return (
    <header className="animate-header-enter sticky top-0 z-30 border-b border-beige/60 bg-paper/95 backdrop-blur-md transition-colors">
      <div className={`${UI_CLASSES.container} flex min-h-20 items-center justify-between gap-4 py-1.5 sm:min-h-22`}>
        <Brand size="nav" />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-semibold lg:flex xl:gap-9">
          {NAV_LINKS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `relative inline-flex min-h-11 items-center transition-colors duration-200 after:absolute after:bottom-2.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-spice after:transition-transform after:duration-300 hover:text-spice hover:after:scale-x-100 ${
                  isActive ? "text-spice after:scale-x-100" : "after:scale-x-0"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={menuToggleRef}
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          className="grid h-11 w-11 place-items-center rounded-md border border-transparent transition-colors hover:border-beige hover:bg-cream lg:hidden"
        >
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
        onKeyDown={handleMobileKeyDown}
        className="absolute inset-x-0 top-full border-b border-beige bg-paper/98 px-6 pb-5 shadow-lg backdrop-blur-md lg:hidden"
      >
        {NAV_LINKS.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `group flex min-h-12 items-center justify-between border-b border-beige/60 text-sm font-bold transition-colors last:border-b-0 hover:text-spice ${
                isActive ? "text-spice" : ""
              }`
            }
          >
            {label}
            <Icon
              name="arrow"
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
