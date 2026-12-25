import { Link } from "react-router-dom"
import Brand from "@/components/ui/Brand"
import Icon from "@/components/ui/Icon"
import { NAV_LINKS, SITE_INFO, UI_CLASSES } from "@/constants/cafe"

export default function Footer() {
  return (
    <footer className="border-t border-beige/10 bg-espresso text-cream">
      <div className={`${UI_CLASSES.container} grid gap-10 py-14 md:grid-cols-[1.35fr_0.65fr] md:py-16 lg:grid-cols-[1.6fr_0.7fr_0.9fr] lg:items-start`}>
        <div>
          <Brand dark />
          <p className="mt-5 max-w-sm font-display text-[1.65rem] leading-tight text-beige">{SITE_INFO.tagline}</p>
          <p className="mt-3 text-sm leading-6 text-beige/65">{SITE_INFO.neighborhood}</p>
        </div>

        <div>
          <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-caramel">Explore</p>
          <nav aria-label="Footer navigation" className="grid gap-3">
            {NAV_LINKS.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className="group w-fit text-sm font-semibold text-beige transition-colors duration-300 hover:text-cream"
              >
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">{label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-caramel">Find us online</p>
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow The Coffee Concept on Instagram"
            className="group flex w-full max-w-72 items-center gap-3 border-y border-beige/20 py-4 pr-2 transition-all duration-300 hover:border-caramel/70"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-caramel/60 text-caramel transition-all duration-300 group-hover:border-beige group-hover:bg-caramel group-hover:text-espresso">
              <Icon name="insta" size={21} strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-cream">Follow on Instagram</span>
              <span className="mt-1 block truncate text-xs tracking-wide text-beige/65">@thecoffeeconceptvimannagar</span>
            </span>
            <Icon name="up" size={16} className="ml-auto shrink-0 text-caramel transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="border-t border-beige/20">
        <div className={`${UI_CLASSES.container} flex flex-col gap-2 py-5 text-xs text-beige/65 sm:flex-row sm:items-center sm:justify-between`}>
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}.
          </p>
          <p className="uppercase tracking-[0.16em]">Viman Nagar · Pune</p>
        </div>
      </div>
    </footer>
  )
}
