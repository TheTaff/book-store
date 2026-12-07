import type { Customer, Receipt } from './types'

export type CustomerForm = {
  name: string
  email: string
  phone: string
  method: Receipt['method']
  city: string
  address: string
  comment: string
}

export type FormErrors = Partial<Record<keyof CustomerForm, string>>

export function normalizePhone(value: string): string | null {
  const phone = value.trim()
  if (!/^\+?[\d\s()-]+$/.test(phone)) return null

  const digits = phone.replace(/\D/g, '')
  if (phone.startsWith('+') && !/^7[3489]\d{9}$/.test(digits)) return null
  const local = /^[78][3489]\d{9}$/.test(digits) ? digits.slice(1) : digits
  return /^[3489]\d{9}$/.test(local) ? '+7' + local : null
}

export function validateCustomer(form: CustomerForm): { customer: Customer | null; errors: FormErrors } {
  const errors: FormErrors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const phone = normalizePhone(form.phone)
  const city = form.city.trim()
  const address = form.address.trim()
  const comment = form.comment.trim()

  if (name.length < 2 || name.length > 60) errors.name = 'Введите имя от 2 до 60 символов.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Введите адрес в формате name@example.ru.'
  if (!phone) errors.phone = 'Введите российский номер, например +7 900 123-45-67.'
  if (form.method === 'delivery') {
    if (!city) errors.city = 'Укажите город.'
    if (!address) errors.address = 'Укажите адрес.'
  }
  if (form.comment.length > 300) errors.comment = 'Комментарий должен быть не длиннее 300 символов.'
  if (Object.keys(errors).length || !phone) return { customer: null, errors }

  const receipt: Receipt = form.method === 'delivery'
    ? { method: 'delivery', city, address }
    : { method: 'pickup' }

  return { customer: { name, email, phone, receipt, comment }, errors }
}
