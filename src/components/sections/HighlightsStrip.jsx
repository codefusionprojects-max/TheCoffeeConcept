import Icon from "@/components/ui/Icon"
import Reveal from "@/components/ui/Reveal"
import { UI_CLASSES } from "@/constants/cafe"
import { HIGHLIGHT_PILLARS } from "@/data/menu"

export default function HighlightsStrip() {
  return (
    <div className="border-b border-beige/65 bg-cream">
      <div className={`${UI_CLASSES.container} grid divide-beige/75 text-sm font-bold tracking-wide sm:grid-cols-3 sm:divide-x`}>
        {HIGHLIGHT_PILLARS.map(({ icon, text }, index) => (
          <Reveal
            key={text}
            delay={index * 90}
            className="flex border-b border-beige/60 last:border-b-0 sm:border-b-0"
          >
            <div className="group relative flex h-full min-h-14.5 w-full items-center justify-center gap-3 overflow-hidden px-4 text-espresso transition-colors duration-300 hover:bg-espresso hover:text-cream sm:min-h-19">
              <span
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 bg-caramel transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-beige/35 text-spice transition-all duration-300 group-hover:scale-110 group-hover:bg-spice group-hover:text-cream">
                <Icon name={icon} size={19} className="transition-transform duration-500 group-hover:-rotate-6" />
              </span>
              <span className="transition-transform duration-300 group-hover:-translate-y-px">{text}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
