import { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Columna 1 */}
        <div className="footer-brand">
          <span className="footer-logo">VIBRA SHOP</span>
          <p className="footer-tagline">
            moda urbana para la generación vibrante. calidad y estilo en cada prenda.
          </p>
        </div>

        {/* Columna 2 */}
        <div className="footer-nav">
          <span className="footer-heading">EXPLORAR</span>
          <a href="#">PRIVACIDAD</a>
          <a href="#">SOPORTE</a>
          <a href="#">ENVÍOS</a>
        </div>

        {/* Columna 3 */}
        <div className="footer-subscribe">
          <span className="footer-heading">SUSCRIPCIÓN</span>
          <p className="footer-sub-text">SUSCRÍBETE PARA OFERTAS EXCLUSIVAS.</p>
          <form className="footer-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="TU EMAIL"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="footer-input"
            />
            <button type="submit" className="footer-btn" aria-label="Suscribirse">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="footer-copy">
        <span>© 2024 VIBRA SHOP. ELECTRIC EDITORIAL.</span>
      </div>
    </footer>
  );
}
