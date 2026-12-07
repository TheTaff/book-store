import type { Book } from './types'

export const genres = ['Классика', 'Фантастика', 'Фэнтези', 'Детектив', 'Приключения', 'Научпоп']

export const sortOptions = [
  { value: 'title', label: 'По названию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'year', label: 'Сначала новые' },
]

export type CatalogFilters = {
  query: string
  selectedGenres: string[]
  minPrice: string
  maxPrice: string
  inStock: boolean
  sort: string
}

function priceBound(value: string | null): string {
  return value && /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) ? value : ''
}

export function readFilters(params: URLSearchParams): CatalogFilters {
  return {
    query: params.get('q') ?? '',
    selectedGenres: genres.filter((genre) => params.getAll('genre').includes(genre)),
    minPrice: priceBound(params.get('minPrice')),
    maxPrice: priceBound(params.get('maxPrice')),
    inStock: params.get('inStock') === '1',
    sort: sortOptions.find((option) => option.value === params.get('sort'))?.value ?? 'title',
  }
}

export function writeFilters(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query) params.set('q', filters.query)
  for (const genre of filters.selectedGenres) params.append('genre', genre)
  if (filters.minPrice) params.set('minPrice', filters.minPrice)
  if (filters.maxPrice) params.set('maxPrice', filters.maxPrice)
  if (filters.inStock) params.set('inStock', '1')
  if (filters.sort !== 'title') params.set('sort', filters.sort)
  return params
}

function searchText(value: string): string {
  return value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')
}

export function filterBooks(books: readonly Book[], filters: CatalogFilters): Book[] {
  const query = searchText(filters.query)

  return books.filter((book) => {
    if (query && !searchText(book.title).includes(query) && !searchText(book.author).includes(query)) {
      return false
    }
    if (filters.selectedGenres.length && !book.genres.some((genre) => filters.selectedGenres.includes(genre))) {
      return false
    }
    if (filters.inStock && !book.inStock) return false
    if (filters.minPrice !== '' && book.price < Number(filters.minPrice)) return false
    if (filters.maxPrice !== '' && book.price > Number(filters.maxPrice)) return false
    return true
  })
}

export function sortBooks(books: readonly Book[], sort: string): Book[] {
  return [...books].sort((a, b) => {
    let difference = 0
    switch (sort) {
      case 'price-asc': difference = a.price - b.price; break
      case 'price-desc': difference = b.price - a.price; break
      case 'rating': difference = b.rating - a.rating; break
      case 'year': difference = b.year - a.year; break
    }
    return difference || a.title.localeCompare(b.title, 'ru')
  })
}
