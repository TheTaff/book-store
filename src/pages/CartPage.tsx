import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CartTotals } from '../components/CartTotals'
import { PageMessage } from '../components/PageMessage'
import { QuantitySelect } from '../components/QuantitySelect'
import { money } from '../components/format'
import { usePageTitle } from '../components/usePageTitle'
import { useShop } from '../shop/ShopProvider'

export function CartPage() {
  usePageTitle('Корзина')
  const { cart, setQuantity, removeBook } = useShop()
  const [message, setMessage] = useState('')

  if (!cart.items.length) {
    return <PageMessage heading="Корзина пуста" description="Выберите книги в каталоге." to="/" action="В каталог" />
  }

  return (
    <>
      <h1>Корзина</h1>
      <div className="with-sidebar">
        <section aria-label="Книги в корзине">
          <ul className="line-list">
            {cart.items.map(({ productId, book, quantity, lineTotal }) => {
              const title = book?.title ?? 'Книга ' + productId
              return (
                <li className="cart-line panel" key={productId}>
                  <div>
                    <h2>{book ? <Link to={'/product/' + book.id}>{title}</Link> : title}</h2>
                    {book && <p className="muted">{book.author}</p>}
                    {book && <p className="unit-price">{money(book.price)} за шт.</p>}
                    {!book?.inStock && <p className="stock unavailable">{book ? 'Нет в наличии' : 'Книга удалена из каталога'}</p>}
                  </div>
                  <QuantitySelect
                    value={quantity}
                    max={book?.inStock ? undefined : quantity}
                    onChange={(value) => setMessage(setQuantity(productId, value))}
                  />
                  <div className="cart-line-end">
                    <strong>{book ? money(lineTotal) : '—'}</strong>
                    <button className="text-button" type="button" aria-label={'Удалить ' + title}
                      onClick={() => setMessage(removeBook(productId))}>
                      Удалить
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
          <p role="status" className="form-error">{message}</p>
        </section>
        <aside className="panel summary">
          <h2>Итого</h2>
          <CartTotals totals={cart.totals} />
          {cart.hasUnavailable ? (
            <>
              <p className="form-error">Удалите недоступные книги, чтобы оформить заказ.</p>
              <button className="button" type="button" disabled>Оформить заказ</button>
            </>
          ) : <Link className="button" to="/checkout">Оформить заказ</Link>}
        </aside>
      </div>
    </>
  )
}
