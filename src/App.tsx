import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Footer from './components/Footer';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <main style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px', minHeight: 'calc(100vh - 64px)' }}>
          <Routes>
            <Route path="/"             element={<CatalogPage />} />
            <Route path="/producto/:id" element={<ProductDetailPage />} />
            <Route path="/carrito"      element={<CartPage />} />
            <Route path="/checkout"     element={<CheckoutPage />} />
            <Route path="*"             element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <Toast />
      </CartProvider>
    </BrowserRouter>
  );
}
