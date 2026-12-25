import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"
import { GALLERY_ITEMS } from "@/data/menu"

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-coffee py-16 text-cream md:py-24">
      <div className={UI_CLASSES.container}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <SectionLabel className="text-beige">Through our lens</SectionLabel>
            <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Food &amp; Coffee Gallery</h2>
          </div>

          <a href={SITE_INFO.instagramUrl} target="_blank" rel="noreferrer" className={UI_CLASSES.outlineButton}>
            <Icon name="insta" size={18} /> More on Instagram <Icon name="up" size={16} />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:auto-rows-fr md:grid-cols-4 md:gap-4">
          {GALLERY_ITEMS.map(({ file, title, position, feature }, index) => (
            <a
              key={file}
              href={`/cafe/${file}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${title} photo (opens in a new tab)`}
              className={`group flex min-w-0 flex-col border border-beige/35 hover:border-beige ${
                feature ? "col-span-2 md:row-span-2" : ""
              }`}
            >
              <Photo
                file={file}
                alt={title}
                className={`${position} ${
                  feature ? "aspect-[5/4] md:aspect-auto md:flex-1" : "aspect-square md:aspect-[4/3]"
                } motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-[1.035]`}
              />
              <span className="flex min-h-12 items-center justify-between gap-2 px-2.5 py-2 text-sm font-semibold sm:px-4">
                <span>
                  <span aria-hidden="true" className="mr-2 hidden text-beige xl:inline">
                    0{index + 1}.
                  </span>
                  {title}
                </span>
                <Icon name="up" size={16} className="shrink-0 text-beige" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
