import { Link } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"

export default function HeroSection({ onOpenCart }) {
  return (
    <section id="home" aria-labelledby="hero-heading" className="grid bg-cream lg:min-h-[620px] lg:grid-cols-[46%_54%]">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12 md:py-16 lg:pr-7 lg:pl-[max(3rem,calc((100vw-1192px)/2))]">
        <p className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.19em] text-spice">
          <Icon name="pin" size={17} /> {SITE_INFO.neighborhood}
        </p>

        <h1
          id="hero-heading"
          className="mt-5 font-display text-[clamp(2.65rem,8vw,5.35rem)] leading-[1.025] font-medium tracking-[-0.052em] lg:text-[clamp(3.3rem,5.4vw,5.65rem)]"
        >
          Good Coffee.
          <br />
          Great Food.
          <br />
          <em className="text-spice">Better Moments.</em>
        </h1>

        <p className="mt-6 max-w-[400px] text-base leading-[1.7] text-muted">
          From your favourite coffee to delicious bites and irresistible desserts, discover moments worth savouring at{" "}
          {SITE_INFO.name}.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/menu" className={UI_CLASSES.solidButton}>
            Explore Our Menu <Icon name="arrow" size={18} />
          </Link>
          <button type="button" onClick={onOpenCart} className={UI_CLASSES.outlineButton}>
            <Icon name="chat" size={19} /> Order on WhatsApp
          </button>
        </div>
      </div>

      <figure className="flex min-w-0 flex-col bg-espresso text-cream">
        <Photo
          file="coffee-together.webp"
          alt="Two black and cream takeaway cups held out in warm sunlight"
          priority
          className="aspect-[5/4] [--photo-position:center_70%] sm:aspect-[16/9] lg:aspect-auto lg:flex-1"
        />
        <figcaption className="flex min-h-13 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-beige/35 px-6 py-3 text-sm sm:px-8">
          <span className="flex items-center gap-2.5 font-semibold">
            <Icon name="sparkle" size={16} className="text-beige" /> Better together
          </span>
          <span className="text-beige">{SITE_INFO.name}</span>
        </figcaption>
      </figure>
    </section>
  )
}
