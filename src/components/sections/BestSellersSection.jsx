import { Link, useLocation } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"
import { BEST_SELLERS } from "@/data/menu"

export default function BestSellersSection({ onSelectCategory }) {
  const { pathname } = useLocation()
  const isHome = pathname === "/"

  return (
    <section id="best-sellers" className="border-t border-beige/60 bg-paper py-16 md:py-22">
      <div className={UI_CLASSES.container}>
        <SectionLabel className="text-spice">The café edit</SectionLabel>
        <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Best Sellers</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          A few favourites from our café. Ask us what’s available today.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {BEST_SELLERS.map(({ name, caption, photo, category, label }, index) => {
            const cardContent = (
              <>
                <Photo
                  file={photo}
                  alt=""
                  className="aspect-[5/4] motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-[1.035]"
                />
                <div className="mt-4 flex items-center justify-between gap-2 text-sm font-bold uppercase tracking-widest text-spice">
                  <span>{label}</span>
                  <span aria-hidden="true">0{index + 1}</span>
                </div>
                <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-2xl font-semibold">
                  {name}
                  <Icon name="up" size={19} className="mt-1 shrink-0" />
                </h3>
                <p className="mt-2 text-sm text-muted">{caption}</p>
              </>
            )

            return (
              <article key={name} className="border-b border-beige">
                {isHome ? (
                  <a
                    href="#menu"
                    onClick={() => onSelectCategory(category)}
                    className="group block pb-4 hover:text-spice"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link
                    to="/menu"
                    onClick={() => onSelectCategory(category)}
                    className="group block pb-4 hover:text-spice"
                  >
                    {cardContent}
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
