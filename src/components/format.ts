const rubles = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })

export function money(value: number): string {
  return rubles.format(value) + '\u00a0₽'
}

export function orderDate(value: string): string {
  return date.format(new Date(value))
}
