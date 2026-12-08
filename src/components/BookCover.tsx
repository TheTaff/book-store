import type { Book } from '../domain/types'

export function BookCover({ book }: { book: Book }) {
  if (book.cover.startsWith('/covers/')) {
    const coverUrl = import.meta.env.BASE_URL + book.cover.slice(1)
    return <img className="book-cover-image" src={coverUrl} alt="" />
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
