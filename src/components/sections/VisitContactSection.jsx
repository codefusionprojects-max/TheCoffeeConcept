import Icon from "@/components/ui/Icon"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"

export default function VisitContactSection() {
  return (
    <section id="visit" className="border-y border-beige bg-cream py-16 md:py-22">
      <div className={`${UI_CLASSES.container} grid gap-9 md:grid-cols-2 md:gap-16`}>
        <div>
          <SectionLabel className="text-spice">The neighbourhood</SectionLabel>
          <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Visit Our Café</h2>
          <address className="mt-5 max-w-[400px] text-base leading-relaxed text-muted not-italic">
            {SITE_INFO.address}
          </address>
          <a href={SITE_INFO.mapsUrl} target="_blank" rel="noreferrer" className={`${UI_CLASSES.solidButton} mt-5`}>
            <Icon name="pin" size={18} /> Get directions <Icon name="up" size={16} />
          </a>
        </div>

        <div id="contact" className="border-t border-beige pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
          <SectionLabel className="text-spice">Say hello</SectionLabel>
          <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Contact Us</h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Questions about the menu, today’s hours, or your order? Get in touch with the café.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-spice underline-offset-4 hover:underline"
            >
              <Icon name="phone" size={18} /> {SITE_INFO.phoneDisplay}
            </a>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-spice underline-offset-4 hover:underline"
            >
              <Icon name="chat" size={18} /> Chat on WhatsApp <Icon name="up" size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
