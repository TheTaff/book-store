import type { Book } from '../domain/types'

export function BookCover({ book }: { book: Book }) {
  if (book.cover.startsWith('/covers/')) {
    return <img className="book-cover-image" src={book.cover} alt="" />
  }

  return (
    <div className="book-cover" aria-hidden="true">
      <div className="cover-paper" style={{ backgroundColor: book.cover }}>
        <span className="cover-author">{book.author}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-rule" />
      </div>
    </div>
  )
}
