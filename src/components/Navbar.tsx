import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { totalItems } = useCart();
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo">◈</span>
          <span className="navbar__name">VIBRA<span className="navbar__name--accent">SHOP</span></span>
        </Link>

        <nav className="navbar__links">
          {['Hombre','Mujer','Accesorios','Ofertas'].map(cat => (
            <a key={cat} href="#" className="navbar__link">{cat}</a>
          ))}
        </nav>

        <div className="navbar__right">
          <div className="navbar__search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input placeholder="Buscar..." />
          </div>

          <button className="navbar__icon-btn" aria-label="Perfil">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>

          <Link to="/carrito" className="navbar__icon-btn" aria-label="Carrito">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            {totalItems > 0 && <span className="navbar__badge" key={totalItems}>{totalItems}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
