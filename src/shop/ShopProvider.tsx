import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { addToCart, calculateCart, changeQuantity } from '../domain/cart'
import { createOrder } from '../domain/order'
import type { Book, Customer, Order, PersistedCart } from '../domain/types'
import { books } from '../storage/catalog'
import { loadCart, loadOrders, saveCart, saveCheckout, storageKeys } from '../storage/local'

type Shop = {
  cart: ReturnType<typeof calculateCart>
  orders: Order[]
  addBook: (book: Book, quantity: number) => string
  setQuantity: (productId: string, quantity: number) => string
  removeBook: (productId: string) => string
  placeOrder: (customer: Customer) => Order | null
}

const ShopContext = createContext<Shop | null>(null)
const saveError = 'Не удалось сохранить корзину в браузере.'

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState(loadCart)
  const [orders, setOrders] = useState(loadOrders)

  useEffect(() => {
    function refresh(event: StorageEvent) {
      if (event.key === null || event.key === storageKeys.cart) setLines(loadCart())
      if (event.key === null || event.key === storageKeys.orders) setOrders(loadOrders())
    }

    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function updateCart(cart: PersistedCart) {
    try {
      saveCart(cart)
      setLines(cart)
      return true
    } catch {
      return false
    }
  }

  function addBook(book: Book, quantity: number) {
    const cart = addToCart(loadCart(), book, quantity)
    if (!cart) return 'Можно добавить до 10 экземпляров одной книги.'
    if (!updateCart(cart)) return saveError

    const line = cart.find((item) => item.productId === book.id)
    return 'В корзине: ' + line?.quantity + ' шт.'
  }

  function setQuantity(productId: string, quantity: number) {
    const cart = changeQuantity(loadCart(), books, productId, quantity)
    if (!cart) return 'Это количество недоступно.'
    return updateCart(cart) ? '' : saveError
  }

  function removeBook(productId: string) {
    const cart = loadCart().filter((line) => line.productId !== productId)
    return updateCart(cart) ? '' : saveError
  }

  function placeOrder(customer: Customer) {
    const previous = loadOrders()
    const order = createOrder(loadCart(), books, customer, previous, new Date())
    if (!order) return null

    const nextOrders = [order, ...previous]
    saveCheckout(nextOrders)
    setOrders(nextOrders)
    setLines([])
    return order
  }

  return (
    <ShopContext.Provider value={{
      cart: calculateCart(lines, books), orders, addBook, setQuantity, removeBook, placeOrder,
    }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const shop = useContext(ShopContext)
  if (!shop) throw new Error('Не найден ShopProvider')
  return shop
}
