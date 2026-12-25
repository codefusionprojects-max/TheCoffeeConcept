import { useMemo, useState } from "react"
import { MENU_ITEMS } from "@/data/menu"

const MAX_ITEM_QUANTITY = 99

/** Manage cart quantities, derived line totals, and screen-reader status announcements. */
export default function useCart() {
  const [cart, setCart] = useState({})
  const [announcement, setAnnouncement] = useState("")

  const lines = useMemo(
    () =>
      MENU_ITEMS.flatMap((item) => {
        const quantity = cart[item.id]
        return quantity && item.price !== undefined
          ? [{ item, quantity, total: quantity * item.price }]
          : []
      }),
    [cart],
  )

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  )

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.total, 0),
    [lines],
  )

  function updateQuantity(id, quantity) {
    setCart((current) => {
      const next = { ...current }
      if (quantity > 0) {
        next[id] = Math.min(MAX_ITEM_QUANTITY, quantity)
      } else {
        delete next[id]
      }
      return next
    })
  }

  function addItem(item, quantity) {
    if (item.price === undefined) return
    const currentQuantity = cart[item.id] ?? 0
    const nextQuantity = Math.min(MAX_ITEM_QUANTITY, currentQuantity + quantity)

    setCart((previous) => ({
      ...previous,
      [item.id]: nextQuantity,
    }))

    setAnnouncement(
      currentQuantity + quantity > MAX_ITEM_QUANTITY
        ? `Maximum ${MAX_ITEM_QUANTITY} ${item.name} per cart.`
        : `${item.name} added. ${nextQuantity} in your cart.`,
    )
  }

  function clearCart() {
    setCart({})
  }

  return {
    cart,
    lines,
    itemCount,
    subtotal,
    announcement,
    addItem,
    updateQuantity,
    clearCart,
  }
}
