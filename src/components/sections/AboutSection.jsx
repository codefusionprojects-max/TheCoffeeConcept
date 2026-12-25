import { Link, useLocation } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import Reveal from "@/components/ui/Reveal"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"

const FIND_US_CLASSES =
  "group mt-4 inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-spice underline decoration-beige decoration-2 underline-offset-8 transition-colors duration-300 hover:text-espresso hover:decoration-caramel"

export default function AboutSection() {
  const { pathname } = useLocation()

  return (
    <section
      id="about"
      className={`${UI_CLASSES.container} grid items-center gap-11 py-16 md:grid-cols-[1fr_0.94fr] md:gap-16 md:py-24 lg:gap-24`}
    >
      <Reveal as="figure" className="group relative pb-5 pl-5">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[84%] w-[91%] border border-caramel transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1.5"
        />
        <div className="relative overflow-hidden">
          <Photo
            file="morning-table.webp"
            alt="Coffee and savoury bites on a café table in the morning sun"
            className="aspect-[1.6] [--photo-position:center_top] motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-700 motion-safe:group-hover:[&_img]:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-espresso/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </div>
        <figcaption className="absolute right-0 bottom-5 flex items-center gap-2 bg-espresso px-3 py-2.5 text-sm font-semibold text-cream shadow-[0_12px_24px_-14px_rgba(50,23,15,0.8)] transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-spice">
          <Icon name="cup" size={15} className="text-beige" />
          At the café table
        </figcaption>
      </Reveal>

      <Reveal delay={140}>
        <SectionLabel className="text-spice">Our story</SectionLabel>
        <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>
          More Than Coffee.
          <br />
          <em className="text-spice">It’s a Concept.</em>
        </h2>
        <p className="mt-6 max-w-122.5 text-base leading-[1.85] text-muted">
          At The Coffee Concept, we believe every great day deserves great coffee, delicious food, and good
          conversations. Whether you're catching up with friends, working on your laptop, or enjoying a peaceful coffee
          break, we have a place for you.
        </p>
        {pathname === "/" ? (
          <a href="#visit" className={FIND_US_CLASSES}>
            Come find us
            <Icon name="arrow" size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        ) : (
          <Link to="/contact" className={FIND_US_CLASSES}>
            Come find us
            <Icon name="arrow" size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        )}
      </Reveal>
    </section>
  )
}
