import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

function formatPrice(n: number): string {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
}

const FREE_SHIPPING_THRESHOLD = 200000;
const SHIPPING_COST = 15900;

export default function CartPage() {
  const { items, increment, decrement, remove, subtotal, totalItems } = useCart();

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const taxes    = subtotal * 0.05;
  const total    = subtotal + shipping + taxes;

  if (items.length === 0) {
    return (
      <div className="cart-empty fade-up">
        <div className="cart-empty__icon">🛒</div>
        <h2 className="cart-empty__title">TU CARRITO ESTÁ VACÍO</h2>
        <p className="cart-empty__sub">Explora el catálogo y agrega los productos que te gusten.</p>
        <Link to="/" className="btn-go">Ver catálogo</Link>
      </div>
    );
  }

  return (
    <div className="cart-page fade-up">
      <div className="cart-page__header">
        <h1 className="cart-page__title">
          MI CARRITO <span>VIBRANTE.</span>
          <span className="cart-page__count">{totalItems} {totalItems === 1 ? 'artículo' : 'artículos'}</span>
        </h1>
        <Link to="/" className="cart-page__back">← Seguir comprando</Link>
      </div>

      <div className="cart-page__layout">
        {/* Items */}
        <div className="cart-items">
          {items.map((item, idx) => (
            <div key={item.key} className="cart-item" style={{ animationDelay: `${idx * 0.06}s` }}>

              {/* Thumbnail: imagen real o emoji de respaldo */}
              <div className="cart-item__thumb" style={{ background: item.bgColor ?? '#f0f0f0' }}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
                  />
                ) : (
                  <span className="cart-item__emoji">{item.emoji}</span>
                )}
              </div>

              <div className="cart-item__info">
                <p className="cart-item__name">{item.name}</p>
                <p className="cart-item__attrs">
                  {[item.color, item.size ? `Talla ${item.size}` : null].filter(Boolean).join(' · ')}
                </p>

                {/* Aviso de stock máximo alcanzado */}
                {item.qty >= item.stock && (
                  <p style={{ fontSize: 11, color: '#d97706', fontWeight: 600, margin: '2px 0' }}>
                    Máximo disponible ({item.stock})
                  </p>
                )}

                <div className="cart-item__row">
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      onClick={() => decrement(item.key)}
                      aria-label="Disminuir"
                    >−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => increment(item.key)}
                      aria-label="Aumentar"
                      disabled={item.qty >= item.stock} // ← NUEVO: bloquear al llegar al stock
                      style={item.qty >= item.stock ? { opacity: 0.35, cursor: 'not-allowed' } : {}}
                    >+</button>
                  </div>
                  <span className="cart-item__price">{formatPrice(item.price * item.qty)}</span>
                </div>
              </div>

              <button className="cart-item__remove" onClick={() => remove(item.key)} aria-label={`Eliminar ${item.name}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="cart-summary">
          <h2 className="cart-summary__title">RESUMEN DE PEDIDO</h2>
          <div className="cart-summary__lines">
            <div className="summary-line">
              <span>Subtotal ({totalItems} {totalItems === 1 ? 'artículo' : 'artículos'})</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-line">
              <span>Envío Estándar</span>
              <span className={shipping === 0 ? 'free' : ''}>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
            </div>
            <div className="summary-line">
              <span>Impuestos</span>
              <span>{formatPrice(taxes)}</span>
            </div>
          </div>

          {shipping > 0 && (
            <div className="cart-summary__promo">
              Agrega <strong>{formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)}</strong> más para envío gratis 🎁
            </div>
          )}

          <div className="summary-line summary-line--total">
            <span>TOTAL</span>
            <span>{formatPrice(total)}</span>
          </div>

          <Link to="/checkout" className="btn-checkout">IR A PAGAR →</Link>
          <Link to="/" className="btn-keep">Seguir comprando</Link>
        </aside>
      </div>
    </div>
  );
}