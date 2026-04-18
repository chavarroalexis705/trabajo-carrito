import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CartItem {
  key: string;
  productId: number;
  name: string;
  price: number;
  emoji: string;
  bgColor: string;
  color: string;
  size: string | null;
  qty: number;
  image?: string;
  stock: number; // ← NUEVO
}

type Action =
  | { type: 'ADD'; payload: Omit<CartItem, 'qty'> }
  | { type: 'INCREMENT'; key: string }
  | { type: 'DECREMENT'; key: string }
  | { type: 'REMOVE'; key: string }
  | { type: 'CLEAR' };

interface CartContextValue {
  items: CartItem[];
  addItem: (payload: Omit<CartItem, 'qty'>) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  remove: (key: string) => void;
  clear: () => void;
  totalItems: number;
  subtotal: number;
  toast: string | null;
}

// ─── Storage ──────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'sprint3_cart';

function loadFromSession(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'ADD': {
      const { key } = action.payload;
      const exists = state.find((i) => i.key === key);
      if (exists) {
        // No superar el stock disponible
        if (exists.qty >= exists.stock) return state;
        return state.map((i) =>
          i.key === key ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }
    case 'INCREMENT':
      return state.map((i) =>
        i.key === action.key
          ? { ...i, qty: Math.min(i.qty + 1, i.stock) } // ← limitado por stock
          : i
      );
    case 'DECREMENT':
      return state.map((i) =>
        i.key === action.key ? { ...i, qty: Math.max(1, i.qty - 1) } : i
      );
    case 'REMOVE':
      return state.filter((i) => i.key !== action.key);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

// ─── Context & Provider ───────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [], loadFromSession);
  const [toast, setToast] = useState<string | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(payload: Omit<CartItem, 'qty'>) {
    dispatch({ type: 'ADD', payload });
    triggerToast(`${payload.name} agregado al carrito`);
  }
  function increment(key: string) { dispatch({ type: 'INCREMENT', key }); }
  function decrement(key: string) { dispatch({ type: 'DECREMENT', key }); }
  function remove(key: string)    { dispatch({ type: 'REMOVE',    key }); }
  function clear()                { dispatch({ type: 'CLEAR' }); }

  function triggerToast(msg: string) {
    setToast(msg);
    if (toastRef.current) clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2800);
  }

  const totalItems = items.reduce((s, i) => s + i.qty, 0);
  const subtotal   = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, increment, decrement, remove, clear, totalItems, subtotal, toast }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}