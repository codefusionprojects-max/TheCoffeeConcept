import Icon from "@/components/ui/Icon"
import { UI_CLASSES } from "@/constants/cafe"
import { HIGHLIGHT_PILLARS } from "@/data/menu"

export default function HighlightsStrip() {
  return (
    <div className="border-b border-beige/65 bg-cream">
      <div className={`${UI_CLASSES.container} grid divide-beige/75 text-sm font-bold tracking-wide sm:grid-cols-3 sm:divide-x`}>
        {HIGHLIGHT_PILLARS.map(({ icon, text }) => (
          <div
            key={text}
            className="flex min-h-[54px] items-center justify-center gap-3 border-b border-beige/60 last:border-0 sm:min-h-[72px] sm:border-b-0"
          >
            <Icon name={icon} size={21} className="shrink-0 text-spice" />
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
