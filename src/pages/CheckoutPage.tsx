import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartTotals } from '../components/CartTotals'
import { CheckoutField } from '../components/CheckoutField'
import { usePageTitle } from '../components/usePageTitle'
import { validateCustomer } from '../domain/customer'
import type { CustomerForm, FormErrors } from '../domain/customer'
import { useShop } from '../shop/ShopProvider'

const initialForm: CustomerForm = {
  name: '', email: '', phone: '', method: 'pickup', city: '', address: '', comment: '',
}

export function CheckoutPage() {
  usePageTitle('Оформление заказа')
  const navigate = useNavigate()
  const { cart, placeOrder } = useShop()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [message, setMessage] = useState('')
  const blocked = !cart.items.length || cart.hasUnavailable

  useEffect(() => {
    const first = Object.keys(errors)[0]
    if (first) document.getElementById(first)?.focus()
  }, [errors])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (blocked) return

    setMessage('')
    const result = validateCustomer(form)
    setErrors(result.errors)
    if (!result.customer) return

    try {
      const order = placeOrder(result.customer)
      if (order) navigate('/order/' + order.id, { replace: true })
      else setMessage('Состав корзины изменился. Проверьте корзину перед оформлением.')
    } catch {
      setMessage('Не удалось сохранить заказ в браузере.')
    }
  }

  return (
    <>
      <Link to="/cart" className="back-link">← В корзину</Link>
      <h1>Оформление заказа</h1>
      <div className="with-sidebar">
        <form className="panel checkout-form" noValidate onSubmit={submit}>
          <h2>Данные покупателя</h2>
          <CheckoutField id="name" label="Имя" autoComplete="name" required
            value={form.name} error={errors.name} onChange={(name) => setForm({ ...form, name })} />
          <CheckoutField id="email" label="Email" type="email" autoComplete="email" required
            value={form.email} error={errors.email} onChange={(email) => setForm({ ...form, email })} />
          <CheckoutField id="phone" label="Телефон" type="tel" autoComplete="tel" required
            value={form.phone} error={errors.phone} onChange={(phone) => setForm({ ...form, phone })} />
          <fieldset>
            <legend>Способ получения</legend>
            <div className="receipt-options">
              <label className="check-label">
                <input type="radio" name="method" value="pickup" checked={form.method === 'pickup'}
                  onChange={() => setForm({ ...form, method: 'pickup' })} />
                Самовывоз
              </label>
              <label className="check-label">
                <input type="radio" name="method" value="delivery" checked={form.method === 'delivery'}
                  onChange={() => setForm({ ...form, method: 'delivery' })} />
                Доставка
              </label>
            </div>
          </fieldset>
          {form.method === 'delivery' && (
            <>
              <CheckoutField id="city" label="Город" autoComplete="address-level2" required
                value={form.city} error={errors.city} onChange={(city) => setForm({ ...form, city })} />
              <CheckoutField id="address" label="Адрес" autoComplete="street-address" required
                value={form.address} error={errors.address} onChange={(address) => setForm({ ...form, address })} />
            </>
          )}
          <CheckoutField id="comment" label="Комментарий (до 300 символов)" multiline
            value={form.comment} error={errors.comment} onChange={(comment) => setForm({ ...form, comment })} />
          {!cart.items.length && <p className="form-error">Корзина пуста. <Link to="/">Перейти в каталог</Link></p>}
          {cart.hasUnavailable && <p className="form-error">Удалите недоступные книги из корзины.</p>}
          <p className="form-error" role="status">{message}</p>
          <button type="submit" className="button" disabled={blocked}>Подтвердить заказ</button>
        </form>
        <aside className="panel summary">
          <h2>Ваш заказ</h2>
          <CartTotals totals={cart.totals} />
        </aside>
      </div>
    </>
  )
}
