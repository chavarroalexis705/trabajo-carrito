import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetailPage.css';

function formatPrice(n: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  }).format(n);
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? '#f59e0b' : 'none'}
          stroke="#f59e0b" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

const DEFAULT_SIZES_ROPA       = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const DEFAULT_SIZES_ZAPATILLAS = ['36', '37', '38', '39', '40', '41', '42', '43', '44'];
const DEFAULT_COLORS = ['Negro', 'Blanco', 'Gris', 'Azul', 'Rojo', 'Verde'];

const COLOR_MAP: Record<string, string> = {
  'Negro':   '#1a1a2e',
  'Blanco':  '#f5f5f0',
  'Gris':    '#d1d5db',
  'Azul':    '#bfdbfe',
  'Rojo':    '#fecaca',
  'Verde':   '#bbf7d0',
  'Naranja': '#fed7aa',
  'Beige':   '#e8d5c4',
  'Caqui':   '#d8dcc8',
  'Oliva':   '#c8d4a0',
  'Café':    '#c4a882',
  'Rosado':  '#fbcfe8',
};

const NO_SIZE_CATEGORIES = ['Bolsos', 'Accesorios'];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct]             = useState<any>(null);
  const [loading, setLoading]             = useState(true);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize]   = useState<string | null>(null);
  const [added, setAdded]                 = useState(false);
  const [sizeError, setSizeError]         = useState(false);
  const [activeThumb, setActiveThumb]     = useState(0);
  const [currentStock, setCurrentStock]   = useState<number>(0);
  const { addItem, items } = useCart();

  useEffect(() => {
    setLoading(true);
    setActiveThumb(0);
    fetch(`http://localhost:3001/products/${id}`)
      .then(r => r.json())
      .then(data => {
        setProduct(data);
        setCurrentStock(data.stock);
        setLoading(false);
        setSelectedColor(DEFAULT_COLORS[0]);
        setSelectedSize(null);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ color: 'var(--text-muted)', padding: 40 }}>Cargando…</p>;
  if (!product) return (
    <div className="not-found">
      <p>Producto no encontrado.</p>
      <Link to="/" style={{ color: 'var(--accent)' }}>← Volver al catálogo</Link>
    </div>
  );

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPct = hasDiscount ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const inStock     = currentStock > 0;

  // Tallas según categoría
  const needsSize = !NO_SIZE_CATEGORIES.includes(product.category);
  const sizes = product.category === 'Zapatillas'
    ? DEFAULT_SIZES_ZAPATILLAS
    : DEFAULT_SIZES_ROPA;

  const colors = DEFAULT_COLORS;
  const bgColor = COLOR_MAP[selectedColor ?? ''] ?? '#f5f5f7';

  // Parsear imágenes múltiples del servidor
  const thumbs: string[] = (() => {
    try {
      const parsed = JSON.parse(product.images ?? '[]');
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [product.image];
    } catch {
      return [product.image];
    }
  })();

  // Cantidad ya en carrito para esta variante
  const cartKey = `${product.id}-${selectedColor ?? 'default'}-${selectedSize ?? 'nosize'}`;
  const qtyInCart = items.find(i => i.key === cartKey)?.qty ?? 0;
  const stockReached = qtyInCart >= currentStock;

  async function handleAddToCart() {
    if (needsSize && !selectedSize) { setSizeError(true); return; }
    setSizeError(false);

    // Verificar límite de stock antes de llamar al servidor
    if (stockReached) return;

    try {
      const res = await fetch(`http://localhost:3001/products/${product.id}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: 1 }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.error ?? 'No se pudo actualizar el stock');
        return;
      }

      const updated = await res.json();
      setCurrentStock(updated.stock);
    } catch {
      alert('Error de conexión con el servidor');
      return;
    }

    addItem({
      key: cartKey,
      productId: product.id,
      name: product.name,
      price: product.price,
      emoji: '🛍️',
      bgColor: bgColor,
      color: selectedColor ?? '',
      size: selectedSize,
      image: product.image,
      stock: product.stock, // ← NUEVO: stock original del producto
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="detail fade-up">
      {/* Breadcrumb */}
      <nav className="detail__breadcrumb">
        <Link to="/" className="detail__bc-link">Catálogo</Link>
        <span className="detail__bc-sep">›</span>
        <span className="detail__bc-link">{product.category}</span>
        <span className="detail__bc-sep">›</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail__layout">
        {/* Gallery */}
        <div className="detail__gallery">
          <div
            className="detail__image-main"
            style={{ background: bgColor, transition: 'background 0.3s ease' }}
          >
            {hasDiscount && (
              <span className="detail__discount-badge">-{discountPct}%</span>
            )}
            {!inStock && (
              <span style={{
                position: 'absolute', top: 16, right: 16,
                background: 'rgba(0,0,0,0.45)', color: '#fff',
                fontSize: 12, fontWeight: 700, padding: '4px 12px',
                borderRadius: 999, letterSpacing: 1,
              }}>Agotado</span>
            )}
            <img
              src={thumbs[activeThumb]}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Thumbnails — solo si hay más de una imagen */}
          {thumbs.length > 1 && (
            <div className="detail__thumbs">
              {thumbs.map((src, i) => (
                <div
                  key={i}
                  className={`detail__thumb${activeThumb === i ? ' active' : ''}`}
                  style={{
                    background: bgColor,
                    overflow: 'hidden',
                    transition: 'background 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onClick={() => setActiveThumb(i)}
                >
                  <img
                    src={src}
                    alt={`Vista ${i + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="detail__info slide-right">
          <p className="detail__category">{product.category?.toUpperCase()}</p>
          <h1 className="detail__name">{product.name?.toUpperCase()}</h1>

          {product.rating != null && (
            <div className="detail__rating">
              <StarRating rating={product.rating} />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>
                {product.rating} — {product.reviews} reseñas
              </span>
            </div>
          )}

          <div className="detail__pricing">
            <span className="detail__price">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <>
                <span className="detail__original">{formatPrice(product.originalPrice)}</span>
                <span className="detail__save">Ahorras {formatPrice(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>

          <p style={{ fontSize: 13, color: inStock ? '#16a34a' : 'var(--pink)', fontWeight: 600 }}>
            {inStock ? `✓ ${currentStock} unidades disponibles` : '✕ Sin stock disponible'}
          </p>

          <p className="detail__description">{product.description}</p>

          {/* Colores */}
          <div className="detail__attr">
            <p className="detail__attr-label">
              Color: <strong>{selectedColor ?? 'Ninguno'}</strong>
            </p>
            <div className="detail__options">
              {colors.map((c: string) => (
                <button
                  key={c}
                  className={`option-btn${selectedColor === c ? ' selected' : ''}`}
                  onClick={() => setSelectedColor(c)}
                >{c}</button>
              ))}
            </div>
          </div>

          {/* Tallas — solo si el producto las necesita */}
          {needsSize && (
            <div className="detail__attr">
              <p className="detail__attr-label">
                Talla:{' '}
                {selectedSize
                  ? <strong>{selectedSize}</strong>
                  : <span className="detail__attr-warn">Selecciona una talla</span>
                }
              </p>
              <div className="detail__options">
                {sizes.map((s: string) => (
                  <button
                    key={s}
                    className={`option-btn size-btn${selectedSize === s ? ' selected' : ''}`}
                    onClick={() => { setSelectedSize(s); setSizeError(false); }}
                  >{s}</button>
                ))}
              </div>
            </div>
          )}

          {sizeError && (
            <p className="detail__warning">Por favor selecciona una talla para continuar.</p>
          )}

          {/* Aviso cuando se alcanzó el stock máximo */}
          {stockReached && inStock && (
            <p style={{ fontSize: 13, color: '#d97706', fontWeight: 600 }}>
              ⚠ Ya tienes el máximo disponible en el carrito ({currentStock} unidades)
            </p>
          )}

          {/* Actions */}
          <div className="detail__actions">
            <button
              className={`btn btn--add${added ? ' btn--added' : ''}${(!inStock || stockReached) ? ' btn--disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!inStock || stockReached}
            >
              {added ? '✓ AGREGADO' : !inStock ? '✕ AGOTADO' : stockReached ? '✕ LÍMITE ALCANZADO' : '+ AGREGAR AL CARRITO'}
            </button>
            <button className="btn btn--wishlist" title="Agregar a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <Link to="/carrito" className="btn btn--cart" style={{ justifyContent: 'center', textAlign: 'center' }}>
            Ver carrito
          </Link>
        </div>
      </div>
    </div>
  );
}