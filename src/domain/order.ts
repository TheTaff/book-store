import { calculateCart } from './cart'
import type { Book, Customer, Order, OrderLine, PersistedCart } from './types'

export function createOrder(
  cart: PersistedCart,
  books: readonly Book[],
  customer: Customer,
  previousOrders: readonly Order[],
  now: Date,
): Order | null {
  const { items, totals } = calculateCart(cart, books)
  if (!items.length) return null

  const lines: OrderLine[] = []
  for (const { book, productId, quantity } of items) {
    if (!book?.inStock) return null
    lines.push({ productId, quantity, title: book.title, author: book.author, unitPrice: book.price })
  }

  let lastNumber = 0
  for (const order of previousOrders) {
    lastNumber = Math.max(lastNumber, Number(order.id))
  }

  return {
    id: String(lastNumber + 1),
    createdAt: now.toISOString(),
    lines,
    customer: { ...customer, receipt: { ...customer.receipt } },
    totals,
  }
}
