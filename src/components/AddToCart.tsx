import { useState } from 'react'
import type { Book } from '../domain/types'
import { useShop } from '../shop/ShopProvider'
import { QuantitySelect } from './QuantitySelect'

export function AddToCart({ book, chooseQuantity = false }: { book: Book; chooseQuantity?: boolean }) {
  const { addBook } = useShop()
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  if (!book.inStock) return <p className="stock unavailable">Нет в наличии</p>

  return (
    <div className="add-book">
      <div className="add-controls">
        {chooseQuantity && <QuantitySelect value={quantity} onChange={setQuantity} />}
        <button type="button" className="button" onClick={() => setMessage(addBook(book, quantity))}>
          В корзину
        </button>
      </div>
      <p className="add-message" role="status">{message}</p>
    </div>
  )
}
