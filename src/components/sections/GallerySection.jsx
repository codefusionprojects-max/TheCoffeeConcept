import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import Reveal from "@/components/ui/Reveal"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"
import { GALLERY_ITEMS } from "@/data/menu"

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-coffee py-16 text-cream md:py-24">
      <div className={UI_CLASSES.container}>
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <SectionLabel className="text-beige">Through our lens</SectionLabel>
            <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Food &amp; Coffee Gallery</h2>
          </div>

          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className={`${UI_CLASSES.outlineButton} hover:border-caramel hover:bg-caramel/15`}
          >
            <Icon name="insta" size={18} className="transition-transform duration-300 group-hover:-rotate-6" />
            More on Instagram
            <Icon name="up" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 md:auto-rows-fr md:grid-cols-4 md:gap-4">
          {GALLERY_ITEMS.map(({ file, title, position, feature }, index) => (
            <Reveal
              key={file}
              delay={Math.min(index, 5) * 80}
              className={feature ? "col-span-2 md:row-span-2" : "min-w-0"}
            >
              <a
                href={`/cafe/${file}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${title} photo (opens in a new tab)`}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden border border-beige/35 bg-coffee transition-all duration-500 hover:-translate-y-1 hover:border-caramel hover:shadow-[0_24px_46px_-24px_rgba(0,0,0,0.75)]"
              >
                <div
                  className={`relative overflow-hidden ${
                    feature ? "aspect-square md:aspect-auto md:flex-1" : "aspect-square md:aspect-4/3"
                  }`}
                >
                  <Photo
                    file={file}
                    alt={title}
                    className={`h-full w-full ${position} motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-700 motion-safe:group-hover:[&_img]:scale-[1.065]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-espresso/65 via-espresso/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 grid h-10 w-10 translate-y-3 place-items-center rounded-full border border-cream/20 bg-cream/95 text-espresso opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Icon name="zoom" size={17} />
                  </span>
                </div>

                <span className="flex min-h-12 items-center justify-between gap-2 px-2.5 py-2 text-sm font-semibold transition-colors duration-300 group-hover:text-beige sm:px-4">
                  <span>
                    <span aria-hidden="true" className="mr-2 hidden text-beige xl:inline">
                      0{index + 1}.
                    </span>
                    {title}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-beige/30 text-beige transition-all duration-300 group-hover:border-caramel group-hover:bg-caramel group-hover:text-espresso">
                    <Icon name="up" size={15} />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
