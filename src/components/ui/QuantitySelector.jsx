import Icon from "@/components/ui/Icon"

export default function QuantitySelector({ name, value, onChange }) {
  return (
    <div className="inline-flex shrink-0 items-center rounded-[3px] border border-[#bba38d] text-sm">
      <button
        type="button"
        aria-label={`Decrease quantity of ${name}`}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="grid h-11 w-11 place-items-center hover:bg-beige/35 disabled:opacity-45"
      >
        <Icon name="minus" size={15} />
      </button>
      <span aria-label={`Quantity: ${value}`} className="min-w-5 text-center font-bold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${name}`}
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        className="grid h-11 w-11 place-items-center hover:bg-beige/35 disabled:opacity-45"
      >
        <Icon name="plus" size={15} />
      </button>
    </div>
  )
}
