import { useEffect, useState } from "react"
import Icon from "@/components/ui/Icon"
import Photo from "@/components/ui/Photo"
import { SITE_INFO } from "@/constants/cafe"
import { formatCurrency } from "@/utils/formatters"

export default function MenuCard({ item, cartQuantity = 0, index = 0, onAddToCart, onUpdateQuantity }) {
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (!justAdded) return undefined
    const timer = setTimeout(() => setJustAdded(false), 850)
    return () => clearTimeout(timer)
  }, [justAdded])

  function handleQuickAdd() {
    onAddToCart(item, 1)
    setJustAdded(true)
  }

  const inquiryUrl = `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hi ${SITE_INFO.name}, could you share today's availability & price for ${item.name}?`,
  )}`

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 11) * 30}ms` }}
      className={`animate-card-reveal group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(50,23,15,0.18)] sm:p-5 ${
        cartQuantity > 0
          ? "border-spice/75 bg-[#fdf8f0] ring-1 ring-spice/15 hover:border-spice"
          : "border-beige/85 bg-paper hover:border-caramel"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-caramel/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start gap-4">
        {item.photo && (
          <Photo
            file={item.photo}
            alt={item.name}
            className="h-21 w-21 shrink-0 rounded-lg border border-beige/65 [--photo-position:center_56%] motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105 sm:h-23 sm:w-23"
          />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-display text-[18px] font-semibold leading-snug text-espresso transition-colors duration-200 group-hover:text-spice sm:text-[19px]">
              {item.vegetarian && (
                <span
                  role="img"
                  aria-label="Vegetarian"
                  title="Vegetarian"
                  className="mr-2 inline-grid h-3.5 w-3.5 -translate-y-px place-items-center rounded-[2px] border border-[#3d5f2c] align-middle"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3d5f2c]" />
                </span>
              )}
              {item.name}
            </h4>

            {cartQuantity > 0 && (
              <span className="shrink-0 rounded-full bg-spice/12 px-2 py-0.5 text-[11px] font-bold text-spice">
                In cart
              </span>
            )}
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-beige/60 pt-3.5">
        {item.price !== undefined ? (
          <span className="font-display text-lg font-bold tracking-tight text-espresso">
            {formatCurrency(item.price)}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-beige bg-cream px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-spice">
            <Icon name="sparkle" size={11} /> Café Signature
          </span>
        )}

        {item.price !== undefined ? (
          cartQuantity > 0 ? (
            <div className="inline-flex items-center overflow-hidden rounded-lg bg-espresso text-cream shadow-sm">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => onUpdateQuantity(item.id, cartQuantity - 1)}
                className="grid h-9 w-9 place-items-center transition-colors hover:bg-spice active:scale-95"
              >
                <Icon name="minus" size={14} />
              </button>
              <span
                key={cartQuantity}
                aria-label={`Quantity in cart: ${cartQuantity}`}
                className="animate-badge-pop min-w-7 text-center text-sm font-bold tabular-nums"
              >
                {cartQuantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                disabled={cartQuantity >= 99}
                onClick={() => onUpdateQuantity(item.id, cartQuantity + 1)}
                className="grid h-9 w-9 place-items-center transition-colors hover:bg-spice disabled:opacity-45 active:scale-95"
              >
                <Icon name="plus" size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={`Add ${item.name} to cart`}
              className={`group/btn inline-flex min-h-9 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                justAdded
                  ? "bg-[#3d5f2c] text-cream shadow-sm"
                  : "bg-espresso text-cream hover:bg-spice hover:shadow-md"
              }`}
            >
              <Icon
                name={justAdded ? "check" : "plus"}
                size={14}
                className={justAdded ? "" : "transition-transform duration-200 group-hover/btn:rotate-90"}
              />
              {justAdded ? "Added" : "Add"}
            </button>
          )
        ) : (
          <a
            href={inquiryUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${item.name} on WhatsApp`}
            className="group/wa inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-beige bg-cream/70 px-3 py-1.5 text-xs font-bold text-spice transition-colors hover:border-caramel hover:bg-cream"
          >
            Ask counter
            <Icon
              name="arrow"
              size={13}
              className="transition-transform duration-200 group-hover/wa:translate-x-0.5"
            />
          </a>
        )}
      </div>
    </article>
  )
}
