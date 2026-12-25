const ADDRESS =
  "12, 18, Hind Vijay Society, 7, Joggers Park Lane, Next to PNG Jewellers, Clover Park, Viman Nagar, Pune, Maharashtra 411014, India."

export const SITE_INFO = {
  name: "The Coffee Concept",
  tagline: "Coffee Solves Everything.",
  neighborhood: "Viman Nagar, Pune",
  instagramUrl:
    "https://www.instagram.com/thecoffeeconceptvimannagar?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==",
  whatsappUrl: "https://wa.me/917247724789",
  phoneDisplay: "07247724789",
  phoneHref: "tel:+917247724789",
  address: ADDRESS,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`The Coffee Concept, ${ADDRESS}`)}`,
  taxNotice:
    "Prices are subject to applicable taxes. 5% GST excluded where applicable, as indicated on the supplied menu.",
}

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Menu", path: "/menu" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
]

const SOLID_BUTTON_BASE =
  "group inline-flex items-center justify-center gap-2.5 rounded-[3px] bg-espresso px-5 py-2.5 text-sm font-bold text-cream shadow-[0_10px_22px_-14px_rgba(50,23,15,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-spice hover:shadow-[0_16px_28px_-14px_rgba(136,76,40,0.7)] active:translate-y-0 active:scale-[0.98]"

export const UI_CLASSES = {
  container: "mx-auto max-w-330 px-6 md:px-12 xl:px-16",
  solidButton: `${SOLID_BUTTON_BASE} min-h-12`,
  solidButtonCompact: `${SOLID_BUTTON_BASE} min-h-11.5`,
  outlineButton:
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] border border-current px-5 py-2.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:bg-beige/20 hover:shadow-[0_12px_24px_-18px_rgba(50,23,15,0.55)] active:translate-y-0 active:scale-[0.98]",
  field:
    "w-full min-h-12 rounded-[3px] border border-[#bba38d] bg-paper px-3 py-2 text-sm placeholder:text-muted",
  sectionHeading:
    "font-display text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.07] tracking-[-0.045em]",
}
