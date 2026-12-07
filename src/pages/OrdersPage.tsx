import { Link } from 'react-router-dom'
import { PageMessage } from '../components/PageMessage'
import { money, orderDate } from '../components/format'
import { usePageTitle } from '../components/usePageTitle'
import { useShop } from '../shop/ShopProvider'

export function OrdersPage() {
  usePageTitle('История заказов')
  const { orders } = useShop()

  if (!orders.length) {
    return <PageMessage heading="Заказов пока нет" description="Здесь появятся оформленные заказы." to="/" action="В каталог" />
  }

  return (
    <>
      <h1>История заказов</h1>
      <ul className="line-list">
        {orders.map((order) => (
          <li className="panel history-row" key={order.id}>
            <div>
              <h2><Link to={'/order/' + order.id}>Заказ №{order.id}</Link></h2>
              <time className="muted" dateTime={order.createdAt}>{orderDate(order.createdAt)}</time>
            </div>
            <span>Позиций: {order.lines.length}</span>
            <strong>{money(order.totals.total)}</strong>
          </li>
        ))}
      </ul>
    </>
  )
}
