export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href="#main">
          <svg className="logo__icon" viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="16" cy="16" rx="10" ry="14" transform="rotate(30 16 16)" />
            <path d="M11 6c6 6 4 14 10 20" />
          </svg>
          <span className="logo__text">Зерно</span>
        </a>

        <a className="btn btn--primary header__cart" href="#cart">
          Корзина
          <span className="header__count" aria-label={`товаров: ${cartCount}`}>{cartCount}</span>
        </a>
      </div>
    </header>
  );
}
