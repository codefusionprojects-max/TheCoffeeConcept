import Icon from "@/components/ui/Icon"
import Reveal from "@/components/ui/Reveal"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"
import { WHY_CHOOSE_US } from "@/data/menu"

export default function WhyChooseUsSection() {
  return (
    <section id="why" className="bg-paper py-16 md:py-24">
      <div className={UI_CLASSES.container}>
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel className="text-spice">The little things</SectionLabel>
            <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Why Choose Us</h2>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-[#bba38d] md:grid md:grid-cols-3">
          {WHY_CHOOSE_US.map(({ icon, title, text }, index) => (
            <Reveal key={title} delay={index * 110}>
              <article className="group relative h-full border-b border-[#bba38d] py-7 transition-colors duration-300 md:border-r md:border-b-0 md:px-8 md:py-9 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center text-spice transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon name={icon} size={27} strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-sm italic text-muted/70">0{index + 1}</span>
                </div>
                <h3 className="mt-8 max-w-[15rem] font-display text-[1.7rem] leading-[1.08] font-semibold">{title}</h3>
                <p className="mt-4 max-w-[19rem] text-sm leading-6 text-muted">{text}</p>
                <span
                  aria-hidden="true"
                  className="mt-6 block h-px w-8 bg-caramel transition-all duration-500 group-hover:w-16"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
