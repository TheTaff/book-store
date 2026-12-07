import { genres } from '../domain/catalog'
import type { CatalogFilters as Filters } from '../domain/catalog'

type Props = {
  filters: Filters
  onChange: (value: Partial<Filters>) => void
  onReset: () => void
}

export function CatalogFilters({ filters, onChange, onReset }: Props) {
  function toggleGenre(genre: string, checked: boolean) {
    const selectedGenres = checked
      ? [...filters.selectedGenres, genre]
      : filters.selectedGenres.filter((value) => value !== genre)
    onChange({ selectedGenres })
  }

  return (
    <aside className="filter-panel" aria-label="Фильтры каталога">
      <h2>Фильтры</h2>
      <fieldset>
        <legend>Жанр</legend>
        {genres.map((genre) => (
          <label className="check-label" key={genre}>
            <input
              type="checkbox"
              checked={filters.selectedGenres.includes(genre)}
              onChange={(event) => toggleGenre(genre, event.target.checked)}
            />
            {genre}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Цена, ₽</legend>
        <div className="price-filter">
          <label>
            От
            <input
              inputMode="numeric"
              value={filters.minPrice}
              maxLength={15}
              onChange={(event) => {
                if (/^\d*$/.test(event.target.value)) onChange({ minPrice: event.target.value })
              }}
            />
          </label>
          <label>
            До
            <input
              inputMode="numeric"
              value={filters.maxPrice}
              maxLength={15}
              onChange={(event) => {
                if (/^\d*$/.test(event.target.value)) onChange({ maxPrice: event.target.value })
              }}
            />
          </label>
        </div>
      </fieldset>
      <label className="check-label">
        <input type="checkbox" checked={filters.inStock} onChange={(event) => onChange({ inStock: event.target.checked })} />
        Только в наличии
      </label>
      <button className="text-button" type="button" onClick={onReset}>Сбросить фильтры</button>
    </aside>
  )
}
