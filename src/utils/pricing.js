export const VAT_RATE = 0.21

export function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)
  const vat = subtotal * VAT_RATE
  return { subtotal, vat, total: subtotal + vat }
}
