import { useEffect, useState } from 'react';
import { formatPrice } from '../utils/format.js';

const FREE_DELIVERY_FROM = 1500;
const DELIVERY_PRICE = 250;

export default function Cart({ items, onIncrease, onDecrease, onRemove, onClear }) {
  const [ordered, setOrdered] = useState(false);

  // Сообщение «Заказ оформлен» скрываем, как только в корзину снова что-то положили
  useEffect(() => {
    if (items.length > 0) setOrdered(false);
  }, [items.length]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_PRICE;
  const total = subtotal + delivery;
  const leftForFree = FREE_DELIVERY_FROM - subtotal;

  function handleOrder() {
    // Учебный проект: заказ никуда не отправляется
    setOrdered(true);
    onClear();
  }

  return (
    <aside className="card cart" id="cart" aria-labelledby="cart-title">
      <h2 className="cart__title" id="cart-title">Корзина</h2>

      {ordered && items.length === 0 && (
        <p className="cart__success" role="status">Спасибо! Заказ оформлен.</p>
      )}

      {items.length === 0 ? (
        !ordered && <p className="cart__empty">Пока пусто. Добавьте что-нибудь из каталога.</p>
      ) : (
        <>
          <ul className="cart__list">
            {items.map((item) => (
              <li className="cart__item" key={item.id}>
                <div className="cart__info">
                  <p className="cart__name">{item.name}</p>
                  <p className="cart__price">{formatPrice(item.price * item.quantity)}</p>
                </div>
                <div className="cart__controls">
                  <div className="stepper stepper--sm" role="group" aria-label={`Количество: ${item.name}`}>
                    <button className="stepper__btn" type="button" onClick={() => onDecrease(item.id)} aria-label="Убрать одну штуку">−</button>
                    <span className="stepper__value">{item.quantity}</span>
                    <button className="stepper__btn" type="button" onClick={() => onIncrease(item.id)} aria-label="Добавить ещё одну">+</button>
                  </div>
                  <button className="link-btn" type="button" onClick={() => onRemove(item.id)}>
                    Удалить<span className="visually-hidden"> {item.name}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <dl className="cart__summary">
            <div className="cart__row"><dt>Товары</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="cart__row"><dt>Доставка</dt><dd>{delivery === 0 ? 'бесплатно' : formatPrice(delivery)}</dd></div>
            <div className="cart__row cart__row--total"><dt>Итого</dt><dd>{formatPrice(total)}</dd></div>
          </dl>

          {leftForFree > 0 && (
            <p className="cart__hint">До бесплатной доставки: {formatPrice(leftForFree)}</p>
          )}

          <button className="btn btn--primary btn--block" type="button" onClick={handleOrder}>
            Оформить заказ
          </button>
          <button className="link-btn cart__clear" type="button" onClick={onClear}>
            Очистить корзину
          </button>
        </>
      )}
    </aside>
  );
}
