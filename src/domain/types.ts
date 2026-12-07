export type Book = {
  id: string
  title: string
  author: string
  description: string
  price: number
  oldPrice: number | null
  genres: string[]
  rating: number
  inStock: boolean
  pages: number
  year: number
  cover: string
}

export type CartLine = { productId: string; quantity: number }
export type PersistedCart = CartLine[]

export type Receipt =
  | { method: 'pickup' }
  | { method: 'delivery'; city: string; address: string }

export type Customer = {
  name: string
  email: string
  phone: string
  receipt: Receipt
  comment: string
}

export type OrderLine = CartLine & {
  title: string
  author: string
  unitPrice: number
}

export type Totals = {
  quantity: number
  subtotal: number
  discount: number
  total: number
}

export type Order = {
  id: string
  createdAt: string
  lines: OrderLine[]
  customer: Customer
  totals: Totals
}
