import { useCart } from '../context/CartContext';
import './Toast.css';

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="toast" key={toast} role="status" aria-live="polite">
      <span className="toast__icon">✓</span>
      {toast}
    </div>
  );
}
