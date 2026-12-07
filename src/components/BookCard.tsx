import { Link } from 'react-router-dom'
import type { Book } from '../domain/types'
import { AddToCart } from './AddToCart'
import { BookCover } from './BookCover'
import { money } from './format'

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="book-card">
      <Link className="book-link" to={'/product/' + book.id}>
        <BookCover book={book} />
        <h2>{book.title}</h2>
      </Link>
      <p className="book-author">{book.author}</p>
      <div className="book-card-end">
        <p className="rating"><span aria-hidden="true">★</span> <span className="visually-hidden">Рейтинг </span>{book.rating.toFixed(1).replace('.', ',')}</p>
        <div className="price">
          <strong>{money(book.price)}</strong>
          {book.oldPrice !== null && <del>{money(book.oldPrice)}</del>}
        </div>
        <AddToCart book={book} />
      </div>
    </article>
  )
}
