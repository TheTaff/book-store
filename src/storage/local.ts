import { isQuantity } from '../domain/cart'
import type { CartLine, Customer, Order, OrderLine, PersistedCart, Receipt, Totals } from '../domain/types'

export const storageKeys = { cart: 'polka.cart', orders: 'polka.orders' }

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isMoney(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function isCartLine(value: unknown): value is CartLine {
  return isObject(value) && typeof value.productId === 'string' && value.productId !== ''
    && isQuantity(value.quantity)
}

function isOrderLine(value: unknown): value is OrderLine {
  return isObject(value) && isCartLine(value) && 'title' in value && typeof value.title === 'string'
    && 'author' in value && typeof value.author === 'string' && 'unitPrice' in value && isMoney(value.unitPrice)
}

function isReceipt(value: unknown): value is Receipt {
  if (!isObject(value)) return false
  if (value.method === 'pickup') return true
  return value.method === 'delivery' && typeof value.city === 'string' && typeof value.address === 'string'
}

function isCustomer(value: unknown): value is Customer {
  return isObject(value) && typeof value.name === 'string' && typeof value.email === 'string'
    && typeof value.phone === 'string' && typeof value.comment === 'string' && isReceipt(value.receipt)
}

function isTotals(value: unknown): value is Totals {
  return isObject(value) && isMoney(value.quantity) && isMoney(value.subtotal)
    && isMoney(value.discount) && isMoney(value.total)
}

function isOrder(value: unknown): value is Order {
  return isObject(value) && typeof value.id === 'string' && /^[1-9]\d*$/.test(value.id)
    && Number.isSafeInteger(Number(value.id))
    && typeof value.createdAt === 'string' && Number.isFinite(Date.parse(value.createdAt))
    && Array.isArray(value.lines) && value.lines.length > 0 && value.lines.every(isOrderLine)
    && isCustomer(value.customer) && isTotals(value.totals)
}

function loadList<T>(key: string, isItem: (value: unknown) => value is T): T[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.every(isItem) ? parsed : []
  } catch {
    return []
  }
}

export function loadCart(): PersistedCart {
  const cart = loadList(storageKeys.cart, isCartLine)
  const ids = new Set(cart.map((line) => line.productId))
  return ids.size === cart.length ? cart : []
}

export function loadOrders(): Order[] {
  const orders = loadList(storageKeys.orders, isOrder)
  const ids = new Set(orders.map((order) => order.id))
  return ids.size === orders.length ? orders : []
}

export function saveCart(cart: PersistedCart): void {
  const lines = cart.map(({ productId, quantity }) => ({ productId, quantity }))
  window.localStorage.setItem(storageKeys.cart, JSON.stringify(lines))
}

export function saveCheckout(orders: Order[]): void {
  const storage = window.localStorage
  const previous = storage.getItem(storageKeys.orders)
  storage.setItem(storageKeys.orders, JSON.stringify(orders))

  try {
    storage.removeItem(storageKeys.cart)
  } catch (error) {
    if (previous === null) storage.removeItem(storageKeys.orders)
    else storage.setItem(storageKeys.orders, previous)
    throw error
  }
}
