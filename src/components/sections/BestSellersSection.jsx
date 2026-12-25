import { Link } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import Reveal from "@/components/ui/Reveal"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"
import { BEST_SELLERS } from "@/data/menu"

export default function BestSellersSection({ onSelectCategory }) {
  return (
    <section id="best-sellers" className="border-t border-beige/60 bg-paper py-16 md:py-22">
      <div className={UI_CLASSES.container}>
        <Reveal>
          <SectionLabel className="text-spice">The café edit</SectionLabel>
          <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Best Sellers</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            A few favourites from our café. Ask us what’s available today.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {BEST_SELLERS.map(({ name, caption, photo, category, label }, index) => {
            const cardContent = (
              <>
                <div className="relative overflow-hidden shadow-[0_14px_28px_-22px_rgba(50,23,15,0.55)] transition-shadow duration-500 group-hover:shadow-[0_24px_38px_-20px_rgba(50,23,15,0.5)]">
                  <Photo
                    file={photo}
                    alt=""
                    className="aspect-5/4 motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-700 motion-safe:group-hover:[&_img]:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-espresso/55 via-espresso/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-cream text-espresso opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Icon name="up" size={17} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-sm font-bold uppercase tracking-widest text-spice">
                  <span>{label}</span>
                  <span aria-hidden="true" className="text-beige transition-colors duration-300 group-hover:text-caramel">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-2xl font-semibold transition-colors duration-300 group-hover:text-spice">
                  {name}
                  <Icon
                    name="up"
                    size={19}
                    className="mt-1 shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-spice"
                  />
                </h3>
                <p className="mt-2 text-sm text-muted transition-colors duration-300 group-hover:text-espresso">{caption}</p>
              </>
            )

            return (
              <Reveal key={name} delay={index * 110}>
                <article className="group border-b border-beige pb-4 transition-all duration-500 hover:-translate-y-1.5 hover:border-caramel">
                  <Link to="/menu" onClick={() => onSelectCategory(category)} className="block hover:text-spice">
                    {cardContent}
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
