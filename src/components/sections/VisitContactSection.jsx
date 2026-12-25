import Icon from "@/components/ui/Icon"
import Reveal from "@/components/ui/Reveal"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"

const CONTACT_LINK_CLASSES =
  "group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-spice transition-colors duration-300 hover:text-espresso"

export default function VisitContactSection() {
  return (
    <section id="visit" className="bg-cream py-16 md:py-22">
      <div className={`${UI_CLASSES.container} overflow-hidden border border-beige`}>
        <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
          <Reveal className="relative overflow-hidden bg-espresso px-6 py-10 text-cream sm:px-10 md:px-12 md:py-14">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
              }}
            />
            <div className="relative">
              <SectionLabel className="text-caramel">The neighbourhood</SectionLabel>
              <h2 className={`${UI_CLASSES.sectionHeading} mt-4 text-cream`}>Visit Our Café</h2>
              <address className="mt-6 max-w-xl text-base leading-7 text-beige not-italic">
                {SITE_INFO.address}
              </address>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 inline-flex min-h-12 items-center gap-3 border-b border-caramel pb-1 text-sm font-bold text-cream transition-colors duration-300 hover:text-caramel"
              >
                <Icon name="pin" size={18} className="transition-transform duration-300 group-hover:-translate-y-1" />
                Get directions
                <Icon
                  name="up"
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={130} className="bg-paper px-6 py-10 sm:px-10 md:px-12 md:py-14">
            <div id="contact">
              <SectionLabel className="text-spice">Say hello</SectionLabel>
              <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Contact Us</h2>
              <p className="mt-5 max-w-md text-base leading-7 text-muted">
                Questions about the menu, today’s hours, or your order? Get in touch with the café.
              </p>
              <div className="mt-7 grid gap-2 border-t border-beige pt-5">
                <a href={SITE_INFO.phoneHref} className={CONTACT_LINK_CLASSES}>
                  <span className="grid h-9 w-9 place-items-center border border-beige transition-all duration-300 group-hover:border-caramel group-hover:bg-caramel group-hover:text-espresso">
                    <Icon name="phone" size={17} />
                  </span>
                  {SITE_INFO.phoneDisplay}
                </a>
                <a href={SITE_INFO.whatsappUrl} target="_blank" rel="noreferrer" className={CONTACT_LINK_CLASSES}>
                  <span className="grid h-9 w-9 place-items-center border border-beige transition-all duration-300 group-hover:border-caramel group-hover:bg-caramel group-hover:text-espresso">
                    <Icon name="chat" size={17} />
                  </span>
                  Chat on WhatsApp
                  <Icon
                    name="up"
                    size={15}
                    className="ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
