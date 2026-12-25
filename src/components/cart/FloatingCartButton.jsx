import Icon from "@/components/ui/Icon"
import { formatCurrency } from "@/utils/formatters"

export default function FloatingCartButton({ itemCount, subtotal, onOpenCart }) {
  if (itemCount === 0) return null

  const itemLabel = `${itemCount} ${itemCount === 1 ? "item" : "items"}`

  return (
    <button
      key={itemCount}
      type="button"
      aria-label={`Open cart, ${itemLabel}, subtotal ${formatCurrency(subtotal)}`}
      onClick={onOpenCart}
      className="animate-badge-pop fixed right-4 bottom-[calc(76px+env(safe-area-inset-bottom))] z-50 inline-flex min-h-12 items-center gap-3 rounded-full border border-beige/70 bg-espresso px-5 py-2.5 text-sm font-bold text-cream shadow-[0_14px_30px_-8px_rgba(29,18,15,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-spice hover:shadow-2xl active:scale-95 sm:right-7 lg:bottom-7"
    >
      <span className="relative grid h-6 w-6 place-items-center rounded-full bg-cream/15">
        <Icon name="bag" size={15} />
      </span>
      <span>
        {itemLabel}
      </span>
      <span aria-hidden="true" className="text-beige">
        ·
      </span>
      <span className="font-display text-base">{formatCurrency(subtotal)}</span>
    </button>
  )
}
