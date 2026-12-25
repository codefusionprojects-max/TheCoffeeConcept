import { Link } from "react-router-dom"

const LOGO_SIZES = {
  default: {
    size: 52,
    className: "h-13 w-13",
  },
  nav: {
    size: 76,
    className: "h-17 w-17 sm:h-19 sm:w-19",
  },
}

export default function Brand({ dark = false, size = "default" }) {
  const logo = LOGO_SIZES[size] ?? LOGO_SIZES.default

  return (
    <Link to="/" aria-label="The Coffee Concept home" className="group inline-flex min-h-12 items-center gap-3">
      <img
        src="/cafe/logo.png"
        alt=""
        width={logo.size}
        height={logo.size}
        className={`${logo.className} shrink-0 object-contain transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 ${dark ? "invert" : ""}`}
        onError={(event) => {
          event.currentTarget.hidden = true
        }}
      />
      <span className="font-display text-[17px] font-bold leading-[1.04] sm:text-[19px]">
        The Coffee
        <br />
        Concept
        <span className={`transition-colors duration-300 group-hover:text-caramel ${dark ? "text-beige" : "text-spice"}`}>
          .
        </span>
      </span>
    </Link>
  )
}
