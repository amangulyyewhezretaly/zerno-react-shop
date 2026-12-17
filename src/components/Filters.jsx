import { categories } from '../data/products.js';

export default function Filters({ category, onCategoryChange, query, onQueryChange, sort, onSortChange }) {
  return (
    <div className="filters">
      <div className="filters__chips" role="group" aria-label="Категория">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${category === item.id ? 'is-active' : ''}`}
            aria-pressed={category === item.id}
            onClick={() => onCategoryChange(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="filters__row">
        <label className="field">
          <span className="field__label">Поиск</span>
          <input
            className="input"
            type="search"
            placeholder="Название или вкус: шоколад, ягоды…"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>

        <label className="field field--sort">
          <span className="field__label">Сортировка</span>
          <select className="input" value={sort} onChange={(event) => onSortChange(event.target.value)}>
            <option value="popular">Сначала популярные</option>
            <option value="cheap">Сначала дешевле</option>
            <option value="expensive">Сначала дороже</option>
          </select>
        </label>
      </div>
    </div>
  );
}
