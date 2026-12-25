import { NavLink } from "react-router-dom"
import Brand from "@/components/ui/Brand"
import Icon from "@/components/ui/Icon"
import { NAV_LINKS, UI_CLASSES } from "@/constants/cafe"

const MOBILE_NAV_ICONS = {
  About: "chat",
  Menu: "book",
  Gallery: "grid",
  Contact: "phone",
}

export default function Header() {
  return (
    <>
      <header className="animate-header-enter fixed inset-x-0 top-0 z-30 border-b border-beige/60 bg-paper/95 backdrop-blur-md transition-colors">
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
        </div>
      </header>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 h-[calc(72px+env(safe-area-inset-bottom))] w-full max-w-full overflow-hidden border-t border-beige/70 bg-paper/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-18px_rgba(50,23,15,0.45)] backdrop-blur-md lg:hidden"
      >
        <div className="grid h-18 w-full max-w-full grid-cols-4">
          {NAV_LINKS.filter(({ path }) => path !== "/").map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `relative flex min-w-0 items-center justify-center px-1 py-2 transition-colors ${
                  isActive ? "text-spice" : "text-muted hover:text-spice"
                }`
              }
            >
              {({ isActive }) => (
                <span className="flex min-w-0 flex-col items-center justify-center gap-1">
                  {isActive && <span className="absolute top-0 h-0.5 w-7 rounded-full bg-spice" />}
                  <span className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${isActive ? "bg-cream" : ""}`}>
                    <Icon name={MOBILE_NAV_ICONS[label]} size={19} strokeWidth={1.65} />
                  </span>
                  <span className="w-full truncate text-center text-[11px] font-bold leading-none">{label}</span>
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  )
}
