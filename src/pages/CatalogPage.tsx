import { useSearchParams } from 'react-router-dom'
import { BookCard } from '../components/BookCard'
import { CatalogFilters as FilterPanel } from '../components/CatalogFilters'
import { usePageTitle } from '../components/usePageTitle'
import { filterBooks, readFilters, sortBooks, sortOptions, writeFilters } from '../domain/catalog'
import type { CatalogFilters } from '../domain/catalog'
import { books, genres } from '../storage/catalog'

export function CatalogPage() {
  usePageTitle('Каталог')
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params, genres)
  const results = sortBooks(filterBooks(books, filters), filters.sort)

  function updateFilters(changes: Partial<CatalogFilters>) {
    setParams(writeFilters({ ...filters, ...changes }))
  }

  function resetFilters() {
    setParams(new URLSearchParams())
  }

  return (
    <>
      <h1>Каталог книг</h1>
      <div className="catalog-tools">
        <label>
          Поиск
          <input
            type="search"
            placeholder="Название или автор"
            value={filters.query}
            onChange={(event) => updateFilters({ query: event.target.value })}
          />
        </label>
        <label>
          Сортировка
          <select value={filters.sort} onChange={(event) => updateFilters({ sort: event.target.value })}>
            {sortOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        <FilterPanel genres={genres} filters={filters} onChange={updateFilters} onReset={resetFilters} />
        <section aria-label="Результаты поиска">
          <p className="result-count" role="status">Найдено книг: {results.length}</p>
          {results.length ? (
            <div className="book-grid">
              {results.map((book) => <BookCard book={book} key={book.id} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>Книги не найдены</h2>
              <p>Попробуйте изменить запрос или сбросить фильтры.</p>
              <button className="button" type="button" onClick={resetFilters}>Сбросить фильтры</button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
