import { formatPrice } from '../utils/format.js';

export default function ProductCard({ product, quantity, onAdd, onRemoveOne }) {
  const { name, notes, price, unit, badge } = product;

  return (
    <article className="card product">
      {badge && <span className={`badge ${badge === 'Новинка' ? 'badge--accent' : ''}`}>{badge}</span>}
      <h2 className="product__title">{name}</h2>
      <p className="product__notes">{notes}</p>

      <div className="product__footer">
        <p className="product__price">
          {formatPrice(price)} <span className="product__unit">/ {unit}</span>
        </p>

        {quantity === 0 ? (
          <button className="btn btn--primary" type="button" onClick={onAdd}>
            В корзину
          </button>
        ) : (
          <div className="stepper" role="group" aria-label={`Количество: ${name}`}>
            <button className="stepper__btn" type="button" onClick={onRemoveOne} aria-label="Убрать одну штуку">−</button>
            <span className="stepper__value" aria-live="polite">{quantity}</span>
            <button className="stepper__btn" type="button" onClick={onAdd} aria-label="Добавить ещё одну">+</button>
          </div>
        )}
      </div>
    </article>
  );
}
