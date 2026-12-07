import type { Totals } from '../domain/types'
import { money } from './format'

export function CartTotals({ totals }: { totals: Totals }) {
  return (
    <dl className="totals">
      <div><dt>Количество</dt><dd>{totals.quantity} шт.</dd></div>
      <div><dt>Сумма без скидки</dt><dd>{money(totals.subtotal)}</dd></div>
      <div><dt>Скидка</dt><dd>{totals.discount > 0 ? '−' : ''}{money(totals.discount)}</dd></div>
      <div className="totals-final"><dt>К оплате</dt><dd>{money(totals.total)}</dd></div>
    </dl>
  )
}
