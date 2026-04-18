import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CatalogPage.css';

const COLORS = [
  { name: 'Negro',   hex: '#1a1a2e' },
  { name: 'Blanco',  hex: '#ffffff' },
  { name: 'Azul',    hex: '#2563eb' },
  { name: 'Rojo',    hex: '#ef4444' },
  { name: 'Verde',   hex: '#22c55e' },
  { name: 'Naranja', hex: '#f59e0b' },
];

const SIZES     = ['XS', 'S', 'M', 'L', 'XL'];
const MAX_PRICE = 500000;
const PAGE_SIZE = 4;  // ← muestra 4 primero, botón carga los siguientes 4

function formatPrice(n: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  }).format(n);
}

function getBadge(product: any): { label: string; cls: string } | null {
  if (!product.originalPrice) return null;
  const pct = Math.round((1 - product.price / product.originalPrice) * 100);
  if (pct >= 30) return { label: 'HOT',     cls: 'badge--hot' };
  if (pct >= 20) return { label: 'NUEVO',   cls: 'badge--nuevo' };
  if (pct >= 10) return { label: 'LIMITED', cls: 'badge--limited' };
  return null;
}

export default function CatalogPage() {
  const [products, setProducts]       = useState<any[]>([]);
  const [loading, setLoading]         = useState(true);
  const [activeSize, setActiveSize]   = useState<string | null>(null);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [maxPrice, setMaxPrice]       = useState(MAX_PRICE);
  const [visible, setVisible]         = useState(PAGE_SIZE);
  const { addItem } = useCart();

  useEffect(() => {
    fetch('http://localhost:3001/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  function clearFilters() {
    setActiveSize(null);
    setActiveColor(null);
    setMaxPrice(MAX_PRICE);
  }

  const sliderPct = Math.round((maxPrice / MAX_PRICE) * 100);
  const filtered  = products.filter(p => p.price <= maxPrice);
  const shown     = filtered.slice(0, visible);

  function handleQuickAdd(e: React.MouseEvent, product: any) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      key: `${product.id}-default`,
      productId: product.id,
      name: product.name,
      price: product.price,
      emoji: '🛍️',
      bgColor: '#e8e8f0',
      color: '',
      size: null,
      image: product.image,
    });
  }

  return (
    <div className="catalog">
      {/* Sidebar */}
      <aside className="catalog__sidebar">
        <div className="sidebar__header">
          <span className="sidebar__title">Filtros</span>
          <button className="sidebar__icon-btn" onClick={clearFilters} title="Limpiar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="filter-group">
          <span className="filter-group__label">TALLA</span>
          <div className="filter-sizes">
            {SIZES.map(s => (
              <button
                key={s}
                className={`filter-size${activeSize === s ? ' active' : ''}`}
                onClick={() => setActiveSize(activeSize === s ? null : s)}
              >{s}</button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__label">COLOR</span>
          <div className="filter-colors">
            {COLORS.map(c => (
              <button
                key={c.name}
                className={`filter-color${activeColor === c.name ? ' active' : ''}`}
                style={{ background: c.hex, border: c.hex === '#ffffff' ? '2px solid #dde2f0' : 'none' }}
                onClick={() => setActiveColor(activeColor === c.name ? null : c.name)}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__label">PRECIO</span>
          <div className="filter-price">
            <input
              type="range"
              className="price-range"
              min={0} max={MAX_PRICE} step={5000}
              value={maxPrice}
              style={{ '--value': `${sliderPct}%` } as React.CSSProperties}
              onChange={e => setMaxPrice(Number(e.target.value))}
            />
            <div className="price-label">
              <span>$ 0</span>
              <span>{formatPrice(maxPrice)}</span>
            </div>
          </div>
        </div>

        <button className="filter-clear" onClick={clearFilters}>Limpiar filtros</button>
      </aside>

      {/* Main */}
      <div className="catalog__main">
        <div className="catalog__hero">
          <p className="catalog__eyebrow">NUEVA TEMPORADA</p>
          <h1 className="catalog__title">Catálogo: Nueva Temporada</h1>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)', padding: '40px 0' }}>Cargando productos…</p>
        ) : (
          <>
            <div className="catalog__grid">
              {shown.map((product, idx) => {
                const badge  = getBadge(product);
                const imgSrc = product.image;
                return (
                  <Link
                    key={product.id}
                    to={`/producto/${product.id}`}
                    className="product-card fade-up"
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <div className="product-card__image">
                      {badge && (
                        <span className={`product-card__badge ${badge.cls}`}>{badge.label}</span>
                      )}
                      <img src={imgSrc} alt={product.name} />
                      <button
                        className="product-card__cart-btn"
                        onClick={e => handleQuickAdd(e, product)}
                        title="Agregar al carrito"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                      </button>
                    </div>
                    <div className="product-card__body">
                      <p className="product-card__name">{product.name}</p>
                      <div className="product-card__footer">
                        <span className="product-card__price">{formatPrice(product.price)}</span>
                        <span className="product-card__sub">{product.category}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Botón cargar más — aparece solo si hay más productos */}
            {visible < filtered.length && (
              <div className="catalog__load-more">
                <button
                  className="btn-load-more"
                  onClick={() => setVisible(v => v + PAGE_SIZE)}
                >
                  Cargar más productos
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
