import { Link } from "react-router-dom"
import Brand from "@/components/ui/Brand"
import Icon from "@/components/ui/Icon"
import { NAV_LINKS, SITE_INFO, UI_CLASSES } from "@/constants/cafe"

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className={`${UI_CLASSES.container} flex flex-wrap items-center justify-between gap-5 py-8`}>
        <div>
          <Brand dark />
          <p className="mt-3 text-sm text-beige">{SITE_INFO.tagline}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-1">
          {NAV_LINKS.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <a
          href={SITE_INFO.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="grid h-11 w-11 place-items-center border border-beige/70 hover:bg-cream/10"
        >
          <Icon name="insta" />
        </a>
      </div>

      <div className="border-t border-beige/40">
        <div className={`${UI_CLASSES.container} flex flex-wrap justify-between gap-2 py-4 text-sm text-beige`}>
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}.
          </p>
          <p>{SITE_INFO.neighborhood}</p>
        </div>
      </div>
    </footer>
  )
}
