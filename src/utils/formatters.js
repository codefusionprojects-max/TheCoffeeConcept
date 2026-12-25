/** Format a numeric INR price using Indian locale grouping. */
export function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN")}`
}

/** Build a prefilled WhatsApp checkout URL from the current cart and customer details. */
export function buildWhatsAppOrderUrl({
  baseUrl,
  customerName,
  phone,
  orderType,
  preferredTime,
  lines,
  subtotal,
  notes,
}) {
  const scheduleLine =
    preferredTime && orderType !== "Dine-in"
      ? [`Preferred ${orderType === "Delivery" ? "delivery" : "pickup"} time: ${preferredTime}`]
      : []

  const message = [
    "THE COFFEE CONCEPT – NEW ORDER",
    "",
    `Customer Name: ${customerName}`,
    `Phone: ${phone}`,
    `Order Type: ${orderType}`,
    ...scheduleLine,
    "",
    "ORDER DETAILS:",
    ...lines.map(({ item, quantity, total }) => `${item.name} × ${quantity} – ${formatCurrency(total)}`),
    "",
    `Subtotal: ${formatCurrency(subtotal)}`,
    "",
    "Special Instructions:",
    notes.trim() || "None",
    "",
    "Please confirm the order and availability.",
  ].join("\n")

  return `${baseUrl}?text=${encodeURIComponent(message)}`
}
