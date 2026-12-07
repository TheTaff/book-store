import { Link, useParams } from 'react-router-dom'
import { AddToCart } from '../components/AddToCart'
import { BookCover } from '../components/BookCover'
import { PageMessage } from '../components/PageMessage'
import { money } from '../components/format'
import { usePageTitle } from '../components/usePageTitle'
import { discountPercent } from '../domain/cart'
import { books } from '../storage/catalog'

export function ProductPage() {
  const { id } = useParams()
  const book = books.find((item) => item.id === id)
  usePageTitle(book?.title ?? 'Товар не найден')

  if (!book) {
    return <PageMessage heading="Товар не найден" description="Этой книги нет в каталоге." to="/" action="В каталог" />
  }

  return (
    <>
      <Link className="back-link" to="/">← В каталог</Link>
      <article className="product-layout">
        <BookCover book={book} />
        <div>
          <h1>{book.title}</h1>
          <p className="product-author">{book.author}</p>
          <p className="product-description">{book.description}</p>
          <dl className="details">
            <div><dt>Жанр</dt><dd>{book.genres.join(', ')}</dd></div>
            <div><dt>Год издания</dt><dd>{book.year}</dd></div>
            <div><dt>Страниц</dt><dd>{book.pages}</dd></div>
            <div><dt>Рейтинг</dt><dd>{book.rating.toFixed(1).replace('.', ',')} из 5</dd></div>
          </dl>
          <div className="price product-price">
            <strong>{money(book.price)}</strong>
            {book.oldPrice !== null && (
              <><del>{money(book.oldPrice)}</del><span className="discount">−{discountPercent(book)}%</span></>
            )}
          </div>
          {book.inStock && <p className="stock">В наличии</p>}
          <AddToCart book={book} chooseQuantity key={book.id} />
        </div>
      </article>
    </>
  )
}
