import { MAX_QUANTITY } from '../domain/cart'

type Props = { value: number; onChange: (value: number) => void; max?: number }

export function QuantitySelect({ value, onChange, max = MAX_QUANTITY }: Props) {
  return (
    <label className="quantity">
      Количество
      <select value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {Array.from({ length: max }, (_, index) => index + 1).map((quantity) => (
          <option value={quantity} key={quantity}>{quantity}</option>
        ))}
      </select>
    </label>
  )
}
