import { Link } from "react-router-dom"

const LOGO_SIZES = {
  default: {
    size: 52,
    className: "h-[52px] w-[52px]",
  },
  nav: {
    size: 76,
    className: "h-[68px] w-[68px] sm:h-[76px] sm:w-[76px]",
  },
}

export default function Brand({ dark = false, size = "default" }) {
  const logo = LOGO_SIZES[size] ?? LOGO_SIZES.default

  return (
    <Link to="/" aria-label="The Coffee Concept home" className="inline-flex min-h-12 items-center gap-3">
      <img
        src="/cafe/logo.png"
        alt=""
        width={logo.size}
        height={logo.size}
        className={`${logo.className} shrink-0 object-contain ${dark ? "invert" : ""}`}
        onError={(event) => {
          event.currentTarget.hidden = true
        }}
      />
      <span className="font-display text-[17px] font-bold leading-[1.04] sm:text-[19px]">
        The Coffee
        <br />
        Concept<span className={dark ? "text-beige" : "text-spice"}>.</span>
      </span>
    </Link>
  )
}
