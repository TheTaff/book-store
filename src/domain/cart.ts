import type { Book, PersistedCart, Totals } from './types'

export const MAX_QUANTITY = 10

export type CartItem = {
  productId: string
  quantity: number
  book: Book | undefined
  lineTotal: number
}

export function isQuantity(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= MAX_QUANTITY
}

function regularPrice(book: Book): number {
  return Math.max(book.oldPrice ?? book.price, book.price)
}

export function discountPercent(book: Book): number {
  const original = regularPrice(book)
  return original > book.price ? Math.round((original - book.price) * 100 / original) : 0
}

export function addToCart(cart: PersistedCart, book: Book, quantity: number): PersistedCart | null {
  const existing = cart.find((line) => line.productId === book.id)
  if (!book.inStock || !isQuantity(quantity)) return null

  if (!existing) return [...cart, { productId: book.id, quantity }]
  const newQuantity = existing.quantity + quantity
  if (!isQuantity(newQuantity)) return null

  return cart.map((line) => line.productId === book.id ? { ...line, quantity: newQuantity } : line)
}

export function changeQuantity(
  cart: PersistedCart,
  books: readonly Book[],
  productId: string,
  quantity: number,
): PersistedCart | null {
  const line = cart.find((item) => item.productId === productId)
  const book = books.find((item) => item.id === productId)
  if (!line || !isQuantity(quantity)) return null
  if (!book?.inStock && quantity > line.quantity) return null

  return cart.map((item) => item.productId === productId ? { ...item, quantity } : item)
}

export function calculateCart(cart: PersistedCart, books: readonly Book[]) {
  const totals: Totals = { quantity: 0, subtotal: 0, discount: 0, total: 0 }
  let hasUnavailable = false
  const items: CartItem[] = []

  for (const line of cart) {
    const book = books.find((item) => item.id === line.productId)
    const lineTotal = (book?.price ?? 0) * line.quantity
    items.push({ ...line, book, lineTotal })
    totals.quantity += line.quantity
    totals.total += lineTotal
    if (book) totals.subtotal += regularPrice(book) * line.quantity
    if (!book?.inStock) hasUnavailable = true
  }

  totals.discount = totals.subtotal - totals.total
  return { items, totals, hasUnavailable }
}
