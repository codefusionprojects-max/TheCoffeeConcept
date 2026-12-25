import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import Icon from "@/components/ui/Icon"
import QuantitySelector from "@/components/ui/QuantitySelector"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"
import { buildWhatsAppOrderUrl, formatCurrency } from "@/utils/formatters"

const INITIAL_CUSTOMER = { name: "", phone: "", time: "" }

export default function CartDrawer({ dialogRef, lines, subtotal, onUpdateQuantity, onClearCart }) {
  const [checkout, setCheckout] = useState(false)
  const [notes, setNotes] = useState("")
  const [orderType, setOrderType] = useState("Takeaway")
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER)

  const checkoutHeadingRef = useRef(null)
  const cartHeadingRef = useRef(null)

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close()
    }
  }

  function handleStageChange(nextCheckout) {
    setCheckout(nextCheckout)
    requestAnimationFrame(() => {
      const targetHeading = nextCheckout ? checkoutHeadingRef : cartHeadingRef
      targetHeading.current?.focus()
    })
  }

  function handleClear() {
    onClearCart()
    setNotes("")
    setCustomer(INITIAL_CUSTOMER)
    setOrderType("Takeaway")
    cartHeadingRef.current?.focus()
  }

  function handleSubmitOrder(event) {
    event.preventDefault()
    const name = customer.name.trim()
    const phone = customer.phone.trim()
    if (!name || !phone || !lines.length) return

    const url = buildWhatsAppOrderUrl({
      baseUrl: SITE_INFO.whatsappUrl,
      customerName: name,
      phone,
      orderType,
      preferredTime: customer.time.trim(),
      lines,
      subtotal,
      notes,
    })

    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setCheckout(false)}
      onClick={handleBackdropClick}
      aria-labelledby="drawer-title"
      className="drawer-animate fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[500px] bg-paper p-0 text-espresso shadow-2xl backdrop:bg-coffee/65 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-beige bg-paper px-5 py-4 sm:px-7">
          <h2
            id="drawer-title"
            ref={checkout ? checkoutHeadingRef : cartHeadingRef}
            tabIndex={-1}
            className="font-display text-[28px] font-semibold"
          >
            {checkout ? "Your order details" : "Your cart"}
          </h2>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close cart"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] border border-beige hover:bg-cream"
          >
            <Icon name="close" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-7 py-14 text-center">
            <Icon name="bag" size={36} className="text-spice" />
            <h3 className="font-display text-3xl">Your cart is empty</h3>
            <p className="max-w-[290px] text-sm leading-relaxed text-muted">
              Pick something from the menu first, or message the café directly.
            </p>
            <Link to="/menu" className={UI_CLASSES.solidButton} onClick={() => dialogRef.current?.close()}>
              Explore Our Menu <Icon name="arrow" size={17} />
            </Link>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-spice underline underline-offset-4"
            >
              Chat with the café <Icon name="up" size={16} />
            </a>
          </div>
        ) : (
          <div className="flex-1 px-5 py-5 sm:px-7">
            {checkout && (
              <button
                type="button"
                onClick={() => handleStageChange(false)}
                className="mb-2 min-h-11 text-sm font-bold text-spice underline underline-offset-4"
              >
                Back to cart
              </button>
            )}

            <ul className="divide-y divide-beige">
              {lines.map(({ item, quantity, total }) => (
                <li key={item.id} className="py-3">
                  <div className="flex justify-between gap-4 text-sm">
                    <strong>
                      {item.name}
                      {checkout && ` × ${quantity}`}
                    </strong>
                    <strong className="shrink-0">{formatCurrency(total)}</strong>
                  </div>

                  {!checkout && (
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <QuantitySelector
                        name={item.name}
                        value={quantity}
                        onChange={(next) => onUpdateQuantity(item.id, next)}
                      />
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => {
                          onUpdateQuantity(item.id, 0)
                          cartHeadingRef.current?.focus()
                        }}
                        className="min-h-11 px-2 text-sm font-bold text-spice underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-2 flex items-center justify-between gap-4 border-t border-beige pt-4 font-bold">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{SITE_INFO.taxNotice}</p>

            {checkout ? (
              <form className="mt-5 grid gap-4" onSubmit={handleSubmitOrder}>
                <label className="grid gap-1.5 text-sm font-bold">
                  Customer name
                  <input
                    className={UI_CLASSES.field}
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    pattern=".*\S.*"
                    value={customer.name}
                    onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-bold">
                  Phone number
                  <input
                    className={UI_CLASSES.field}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={24}
                    pattern="\+?[0-9](?:[ ]*[0-9]){6,14}"
                    title="Enter 7 to 15 digits. You can include a country code and spaces."
                    value={customer.phone}
                    onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-bold">
                  Order type
                  <select
                    className={UI_CLASSES.field}
                    value={orderType}
                    onChange={(event) => setOrderType(event.target.value)}
                  >
                    <option>Takeaway</option>
                    <option>Dine-in</option>
                    <option>Delivery</option>
                  </select>
                </label>

                {orderType !== "Dine-in" && (
                  <label className="grid gap-1.5 text-sm font-bold">
                    {orderType === "Delivery" ? "Preferred delivery time" : "Preferred pickup time"} (optional)
                    <input
                      className={UI_CLASSES.field}
                      type="time"
                      name="time"
                      value={customer.time}
                      onChange={(event) => setCustomer({ ...customer, time: event.target.value })}
                    />
                  </label>
                )}

                <label className="grid gap-1.5 text-sm font-bold">
                  Special instructions
                  <textarea
                    className={UI_CLASSES.field}
                    rows={3}
                    maxLength={600}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </label>

                <p id="whatsapp-help" className="text-sm leading-relaxed text-muted">
                  WhatsApp opens with a prefilled message. Press Send in WhatsApp, then wait for the café to confirm
                  your order and availability.
                </p>

                <button className={UI_CLASSES.solidButton} type="submit" aria-describedby="whatsapp-help">
                  <Icon name="chat" /> Send Order on WhatsApp
                </button>
              </form>
            ) : (
              <div className="mt-5 grid gap-3">
                <label className="grid gap-1.5 text-sm font-bold">
                  Special instructions
                  <textarea
                    className={UI_CLASSES.field}
                    rows={3}
                    maxLength={600}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Anything the café should know?"
                  />
                </label>

                <button type="button" className={UI_CLASSES.solidButton} onClick={() => handleStageChange(true)}>
                  Review &amp; enter order details <Icon name="arrow" size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-11 justify-self-start text-sm font-bold text-spice underline underline-offset-4"
                >
                  Clear cart
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </dialog>
  )
}
