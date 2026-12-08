import { describe, expect, it } from 'vitest'
import { addToCart, calculateCart, changeQuantity, discountPercent } from './cart'
import { filterBooks, readFilters, sortBooks, writeFilters } from './catalog'
import { normalizePhone, validateCustomer } from './customer'
import type { CustomerForm } from './customer'
import { createOrder } from './order'
import type { Book, Customer } from './types'

const book: Book = {
  id: 'duna',
  title: 'Дюна',
  author: 'Фрэнк Герберт',
  description: 'Роман об Арракисе.',
  price: 800,
  oldPrice: 1000,
  genres: ['Фантастика'],
  rating: 4.9,
  inStock: true,
  pages: 704,
  year: 2024,
  cover: '#785033',
}
const cheap: Book = { ...book, id: 'piknik', title: 'Пикник на обочине', price: 500, oldPrice: null }
const unavailable: Book = { ...book, id: 'solyaris', title: 'Солярис', inStock: false }

const form: CustomerForm = {
  name: ' Ирина ',
  email: 'irina@example.ru',
  phone: '8 (921) 123-45-67',
  method: 'pickup',
  city: '',
  address: '',
  comment: '',
}
const customer: Customer = {
  name: 'Ирина',
  email: 'irina@example.ru',
  phone: '+79211234567',
  receipt: { method: 'pickup' },
  comment: '',
}

describe('Каталог', () => {
  it('восстанавливает фильтры из URL и сортирует отфильтрованные книги', () => {
    const filters = readFilters(new URLSearchParams({
      q: '  герберт ', genre: 'Фантастика', minPrice: '500', maxPrice: '800', inStock: '1', sort: 'price-asc',
    }), book.genres)
    expect(readFilters(writeFilters(filters), book.genres)).toEqual(filters)
    expect(sortBooks(filterBooks([book, cheap, unavailable], filters), filters.sort)).toEqual([cheap, book])
  })

  it('восстанавливает новый жанр каталога один раз и пропускает удалённый', () => {
    const newGenre = 'Мемуары'
    const params = new URLSearchParams()
    params.append('genre', newGenre)
    params.append('genre', 'Удалённый жанр')
    params.append('genre', newGenre)

    expect(readFilters(params, [newGenre]).selectedGenres).toEqual([newGenre])
  })

  it('игнорирует ошибочные параметры и не меняет исходный список', () => {
    const filters = readFilters(new URLSearchParams('minPrice=bad&genre=bad&sort=bad'), book.genres)
    expect(filters).toMatchObject({ minPrice: '', selectedGenres: [], sort: 'title' })
    const books = [book, cheap]
    expect(sortBooks(books, 'price-asc')).toEqual([cheap, book])
    expect(books[0]).toBe(book)
  })
})

describe('Корзина', () => {
  it('считает итог от текущей цены и количества', () => {
    const cart = [{ productId: book.id, quantity: 2 }, { productId: cheap.id, quantity: 1 }]
    expect(calculateCart(cart, [book, cheap]).totals).toEqual({
      quantity: 3, subtotal: 2500, discount: 400, total: 2100,
    })
    expect(discountPercent(book)).toBe(20)
    expect(discountPercent(cheap)).toBe(0)
  })

  it('соблюдает предел количества и не добавляет отсутствующую книгу', () => {
    const cart = [{ productId: book.id, quantity: 8 }]
    expect(addToCart(cart, book, 2)).toEqual([{ productId: book.id, quantity: 10 }])
    expect(addToCart(cart, book, 3)).toBeNull()
    expect(addToCart([], unavailable, 1)).toBeNull()
    expect(changeQuantity(cart, [book], book.id, 0)).toBeNull()
  })

  it('оставляет отсутствующие книги видимыми, позволяя уменьшить количество', () => {
    const cart = [{ productId: unavailable.id, quantity: 2 }]
    expect(calculateCart(cart, [unavailable]).hasUnavailable).toBe(true)
    expect(calculateCart(cart, []).items[0].productId).toBe(unavailable.id)
    expect(changeQuantity(cart, [unavailable], unavailable.id, 3)).toBeNull()
    expect(changeQuantity(cart, [unavailable], unavailable.id, 1)).toEqual([
      { productId: unavailable.id, quantity: 1 },
    ])
  })
})

describe('Покупатель', () => {
  it('нормализует телефон и отбрасывает адрес самовывоза', () => {
    expect(normalizePhone('+7 (495) 123-45-67')).toBe('+74951234567')
    expect(normalizePhone('9211234567')).toBe('+79211234567')
    expect(normalizePhone('+1 921 123-45-67')).toBeNull()
    expect(validateCustomer({ ...form, city: 'Москва', address: 'Тверская, 1' }).customer).toEqual(customer)
  })

  it('проверяет обязательные поля, длину и адрес доставки', () => {
    const result = validateCustomer({
      ...form, method: 'delivery', name: 'И', email: 'irina@', phone: '123', comment: 'а'.repeat(301),
    })
    expect(result.customer).toBeNull()
    expect(Object.keys(result.errors).sort()).toEqual(['address', 'city', 'comment', 'email', 'name', 'phone'])
    expect(validateCustomer({ ...form, method: 'delivery', city: 'Москва', address: 'Тверская, 1' }).customer?.receipt)
      .toEqual({ method: 'delivery', city: 'Москва', address: 'Тверская, 1' })
  })
})

describe('Заказы', () => {
  it('фиксирует цены и даёт повторному заказу новый номер', () => {
    const cart = [{ productId: book.id, quantity: 2 }]
    const date = new Date('2026-12-07T15:00:00Z')
    const first = createOrder(cart, [book], customer, [], date)
    expect(first?.lines[0].unitPrice).toBe(800)
    expect(first?.totals.total).toBe(1600)
    expect(first?.createdAt).toBe('2026-12-07T15:00:00.000Z')
    if (!first) throw new Error('Ожидался первый заказ')
    const second = createOrder(cart, [{ ...book, price: 900 }], customer, [first], date)
    expect(second?.id).toBe('2')
    expect(second?.totals.total).toBe(1800)
    expect(first.id).toBe('1')
    expect(first.totals.total).toBe(1600)
  })

  it('не создаёт заказ из пустой корзины или недоступных книг', () => {
    const date = new Date()
    expect(createOrder([], [book], customer, [], date)).toBeNull()
    expect(createOrder([{ productId: unavailable.id, quantity: 1 }], [unavailable], customer, [], date)).toBeNull()
  })
})
