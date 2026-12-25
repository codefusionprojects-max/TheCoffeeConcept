import { Link, useLocation } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"

const FIND_US_CLASSES =
  "mt-4 inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-spice underline decoration-beige underline-offset-8 hover:decoration-current"

export default function AboutSection() {
  const { pathname } = useLocation()

  return (
    <section
      id="about"
      className={`${UI_CLASSES.container} grid items-center gap-11 py-16 md:grid-cols-[1fr_0.94fr] md:gap-16 md:py-24 lg:gap-24`}
    >
      <figure className="relative pb-5 pl-5">
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-[84%] w-[91%] border border-caramel" />
        <Photo
          file="morning-table.webp"
          alt="Coffee and savoury bites on a café table in the morning sun"
          className="aspect-[1.32] [--photo-position:center_60%]"
        />
        <figcaption className="absolute right-0 bottom-5 bg-espresso px-3 py-2.5 text-sm font-semibold text-cream">
          At the café table
        </figcaption>
      </figure>

      <div>
        <SectionLabel className="text-spice">Our story</SectionLabel>
        <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>
          More Than Coffee.
          <br />
          <em className="text-spice">It’s a Concept.</em>
        </h2>
        <p className="mt-6 max-w-[490px] text-base leading-[1.85] text-muted">
          At The Coffee Concept, we believe every great day deserves great coffee, delicious food, and good
          conversations. Whether you're catching up with friends, working on your laptop, or enjoying a peaceful coffee
          break, we have a place for you.
        </p>
        {pathname === "/" ? (
          <a href="#visit" className={FIND_US_CLASSES}>
            Come find us <Icon name="arrow" size={17} />
          </a>
        ) : (
          <Link to="/contact" className={FIND_US_CLASSES}>
            Come find us <Icon name="arrow" size={17} />
          </Link>
        )}
      </div>
    </section>
  )
}
