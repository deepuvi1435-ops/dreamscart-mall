import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
          <Toaster 
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#ffffff',
                color: '#272e42',
                boxShadow: '0px 20px 40px rgba(39, 46, 66, 0.08)',
                borderRadius: '0.75rem',
                border: '1px solid #eef0ff'
              },
              success: {
                iconTheme: {
                  primary: '#0050d4',
                  secondary: '#ffffff',
                },
              },
            }}
          />
          <Navbar />
          <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-10 w-full overflow-hidden">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:categoryId" element={<ProductListing />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/cart" 
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
