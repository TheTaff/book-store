import { Link, useParams } from 'react-router-dom'
import { CartTotals } from '../components/CartTotals'
import { PageMessage } from '../components/PageMessage'
import { money, orderDate } from '../components/format'
import { usePageTitle } from '../components/usePageTitle'
import { useShop } from '../shop/ShopProvider'

export function OrderPage() {
  const { id } = useParams()
  const { orders } = useShop()
  const order = orders.find((item) => item.id === id)
  const title = order ? 'Заказ №' + order.id : 'Заказ не найден'
  usePageTitle(title)

  if (!order) {
    return <PageMessage heading={title} description="Заказ с таким номером не найден в истории." to="/orders" action="К истории заказов" />
  }

  const { customer } = order
  return (
    <>
      <Link className="back-link" to="/orders">← К истории заказов</Link>
      <h1>{title}</h1>
      <p className="order-date muted"><time dateTime={order.createdAt}>{orderDate(order.createdAt)}</time></p>
      <div className="with-sidebar">
        <div className="order-info">
          <section className="panel contact-panel">
            <h2>Состав заказа</h2>
            <ul className="line-list">
              {order.lines.map((line) => (
                <li className="order-line" key={line.productId}>
                  <div>
                    <h3>{line.title}</h3>
                    <p className="muted">{line.author}</p>
                    <p>{line.quantity} шт. × {money(line.unitPrice)}</p>
                  </div>
                  <strong>{money(line.quantity * line.unitPrice)}</strong>
                </li>
              ))}
            </ul>
          </section>
          <section className="panel contact-panel">
            <h2>Получатель</h2>
            <dl className="details">
              <div><dt>Имя</dt><dd>{customer.name}</dd></div>
              <div><dt>Email</dt><dd>{customer.email}</dd></div>
              <div><dt>Телефон</dt><dd>{customer.phone}</dd></div>
              <div><dt>Способ получения</dt><dd>{customer.receipt.method === 'pickup' ? 'Самовывоз' : 'Доставка'}</dd></div>
              {customer.receipt.method === 'delivery' && (
                <>
                  <div><dt>Город</dt><dd>{customer.receipt.city}</dd></div>
                  <div><dt>Адрес</dt><dd>{customer.receipt.address}</dd></div>
                </>
              )}
              {customer.comment && <div><dt>Комментарий</dt><dd>{customer.comment}</dd></div>}
            </dl>
          </section>
        </div>
        <aside className="panel summary">
          <h2>Итого</h2>
          <CartTotals totals={order.totals} />
        </aside>
      </div>
    </>
  )
}
