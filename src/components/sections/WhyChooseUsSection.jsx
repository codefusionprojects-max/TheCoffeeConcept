import Icon from "@/components/ui/Icon"
import SectionLabel from "@/components/ui/SectionLabel"
import { UI_CLASSES } from "@/constants/cafe"
import { WHY_CHOOSE_US } from "@/data/menu"

export default function WhyChooseUsSection() {
  return (
    <section id="why" className={`${UI_CLASSES.container} py-16 md:py-24`}>
      <SectionLabel className="text-spice">The little things</SectionLabel>
      <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Why Choose Us</h2>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {WHY_CHOOSE_US.map(({ icon, title, text }) => (
          <article key={title} className="border border-beige bg-cream p-6">
            <Icon name={icon} size={28} className="text-spice" />
            <h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
