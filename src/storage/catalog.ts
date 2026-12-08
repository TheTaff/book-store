import data from '../data/books.json'
import type { Book } from '../domain/types'

export const books: readonly Book[] = data
export const genres: readonly string[] = [...new Set(books.flatMap((book) => book.genres))]
