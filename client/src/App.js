import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- CONTEXT PROVIDERS ---
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { RestaurantAuthProvider } from './context/RestaurantAuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';

// --- REUSABLE COMPONENTS ---
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import RestaurantProtectedRoute from './components/RestaurantProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

// --- PAGES ---
// Customer-Facing
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RestaurantPage from './pages/RestaurantPage';
import CartPage from './pages/CartPage';
import MyOrdersPage from './pages/MyOrdersPage';
import PartnerPage from './pages/PartnerPage';
import CheckoutPage from './pages/CheckoutPage'; // <-- Newly added page

// Restaurant Portal
import RestaurantLoginPage from './pages/RestaurantLoginPage';
import RestaurantDashboardPage from './pages/RestaurantDashboardPage';
import ManageMenuPage from './pages/ManageMenuPage';

// Admin Portal
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function App() {
  return (
    <AuthProvider>
      <RestaurantAuthProvider>
        <AdminAuthProvider>
          <CartProvider>
            <Router>
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow container mx-auto p-4 md:p-8">
                  <Routes>
                    {/* --- Customer-Facing Routes --- */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/restaurants" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/partner-with-us" element={<PartnerPage />} />
                    <Route path="/restaurants/:id" element={<RestaurantPage />} />
                    
                    {/* --- Protected Customer Routes --- */}
                    <Route element={<ProtectedRoute />}>
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} /> {/* <-- Newly added route */}
                      <Route path="/my-orders" element={<MyOrdersPage />} />
                    </Route>

                    {/* --- Restaurant Portal Routes --- */}
                    <Route path="/restaurant/login" element={<RestaurantLoginPage />} />
                    <Route element={<RestaurantProtectedRoute />}>
                      <Route path="/restaurant/dashboard" element={<RestaurantDashboardPage />} />
                      <Route path="/restaurant/menu" element={<ManageMenuPage />} />
                    </Route>

                    {/* --- Admin Portal Routes --- */}
                    <Route path="/admin/login" element={<AdminLoginPage />} />
                    <Route element={<AdminProtectedRoute />}>
                      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                    </Route>
                  </Routes>
                </main>
              </div>
            </Router>
          </CartProvider>
        </AdminAuthProvider>
      </RestaurantAuthProvider>
    </AuthProvider>
  );
}

export default App;