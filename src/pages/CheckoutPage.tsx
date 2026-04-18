import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CheckoutPage.css';

function formatPrice(n: number): string {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
}

export default function CheckoutPage() {
  const { items, subtotal, totalItems } = useCart();
  const shipping = subtotal >= 200000 ? 0 : 15900;
  const total    = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="checkout-empty fade-up">
        <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>No hay artículos en el carrito.</p>
        <Link to="/" className="checkout-link">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="checkout fade-up">
      <div className="checkout__card">
        <div className="checkout__icon">◈</div>
        <h1 className="checkout__title">CHECKOUT</h1>
        <p className="checkout__sub">
          El flujo de pago completo se implementará en el próximo sprint.<br />
          Aquí verás el resumen final de tu compra.
        </p>

        <div className="checkout__summary">
          <div className="checkout__row"><span>Artículos</span><span>{totalItems}</span></div>
          <div className="checkout__row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="checkout__row">
            <span>Envío</span>
            <span className={shipping === 0 ? 'free' : ''}>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
          </div>
          <div className="checkout__row checkout__row--total">
            <span>TOTAL</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <div className="checkout__actions">
          <button className="checkout__btn-pay" disabled>
            Confirmar pago (próximamente)
          </button>
          <Link to="/carrito" className="checkout__btn-back">← Volver al carrito</Link>
        </div>
      </div>
    </div>
  );
}
