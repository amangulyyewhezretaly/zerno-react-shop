import { useMemo, useState } from 'react';
import { products } from './data/products.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import Header from './components/Header.jsx';
import Filters from './components/Filters.jsx';
import ProductCard from './components/ProductCard.jsx';
import Cart from './components/Cart.jsx';

const sorters = {
  popular: (a, b) => b.popularity - a.popularity,
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
};

export default function App() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  // Корзина хранится как объект { [id товара]: количество }
  const [cart, setCart] = useLocalStorage('zerno-cart', {});

  // Пересчитываем список только когда меняются фильтры
  const visibleProducts = useMemo(() => {
    const text = query.trim().toLowerCase();
    return products
      .filter((p) => category === 'all' || p.category === category)
      .filter((p) => !text || p.name.toLowerCase().includes(text) || p.notes.toLowerCase().includes(text))
      .sort(sorters[sort]);
  }, [category, query, sort]);

  const cartItems = products
    .filter((p) => cart[p.id])
    .map((p) => ({ ...p, quantity: cart[p.id] }));

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function changeQuantity(id, delta) {
    setCart((prev) => {
      const next = { ...prev };
      const quantity = (next[id] || 0) + delta;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  function removeItem(id) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main className="container page" id="main">
        <section className="catalog" aria-labelledby="catalog-title">
          <h1 className="page__title" id="catalog-title">Свежая обжарка и десерты</h1>
          <Filters
            category={category}
            onCategoryChange={setCategory}
            query={query}
            onQueryChange={setQuery}
            sort={sort}
            onSortChange={setSort}
          />

          <p className="catalog__count" aria-live="polite">
            Найдено товаров: {visibleProducts.length}
          </p>

          {visibleProducts.length > 0 ? (
            <ul className="catalog__list">
              {visibleProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    quantity={cart[product.id] || 0}
                    onAdd={() => changeQuantity(product.id, 1)}
                    onRemoveOne={() => changeQuantity(product.id, -1)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p>Ничего не нашлось. Попробуйте другой запрос.</p>
              <button className="btn btn--ghost" type="button" onClick={() => { setQuery(''); setCategory('all'); }}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </section>

        <Cart
          items={cartItems}
          onIncrease={(id) => changeQuantity(id, 1)}
          onDecrease={(id) => changeQuantity(id, -1)}
          onRemove={removeItem}
          onClear={() => setCart({})}
        />
      </main>
    </>
  );
}
