import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { BookProvider } from './contexts/BookContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { AuthorProvider } from './contexts/AuthorContext';
import { ReaderProvider } from './contexts/ReaderContext';
import { PWAProvider } from './contexts/PWAContext';
import { I18nProvider } from './contexts/I18nContext';
import { CartProvider } from './contexts/CartContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import MFA from './pages/Auth/MFA';
import BookDetails from './pages/Books/BookDetails';
import Library from './pages/Library/Library';
import Search from './pages/Search/Search';
import Profile from './pages/Profile/Profile';
import Admin from './pages/Admin/Admin';
import Cart from './pages/Cart/Cart';
import Favorites from './pages/Favorites/Favorites';
import Notifications from './pages/Notifications/Notifications';
import AuthorDashboard from './pages/Author/AuthorDashboard';
import Reader from './pages/Reader/Reader';
import PWADashboard from './pages/PWA/PWADashboard';
import PaymentStatus from './pages/Payments/PaymentStatus';
import TestPage from './components/Test/TestPage';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AdminRoute from './components/Auth/AdminRoute';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import UpdateBanner from './components/PWA/UpdateBanner';
import CookieConsent from './components/Layout/CookieConsent';
import AccessibilityEnhancer from './components/Accessibility/AccessibilityEnhancer';

function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AuthProvider>
          <BookProvider>
            <CartProvider>
              <NotificationProvider>
                <AuthorProvider>
                  <ReaderProvider>
                    <PWAProvider>
                    <Router>
                      <div className="min-h-screen bg-gray-50">
                        <UpdateBanner />
                        <CookieConsent />
                        <AccessibilityEnhancer />
                        <Routes>
                          {/* Routes publiques (sans layout) */}
                          <Route path="/login" element={<Login />} />
                          <Route path="/register" element={<Register />} />
                          <Route path="/mfa" element={<MFA />} />
                          <Route path="/payment/status" element={<PaymentStatus />} />
                          
                          {/* Routes avec layout */}
                          <Route path="/" element={<Layout />}>
                            <Route index element={<Home />} />
                            <Route path="search" element={<Search />} />
                            <Route path="cart" element={<Cart />} />
                            <Route path="books/:id" element={<BookDetails />} />
                            <Route path="test" element={<TestPage />} />
                            
                            {/* Routes protégées */}
                            <Route element={<ProtectedRoute />}>
                              <Route path="library" element={<Library />} />
                              <Route path="profile" element={<Profile />} />
                              <Route path="favorites" element={<Favorites />} />
                              <Route path="notifications" element={<Notifications />} />
                              <Route path="author" element={<AuthorDashboard />} />
                              <Route path="reader/:bookId" element={<Reader />} />
                              <Route path="pwa" element={<PWADashboard />} />
                            </Route>
                            
                            {/* Routes admin */}
                            <Route element={<AdminRoute />}>
                              <Route path="admin" element={<Admin />} />
                            </Route>
                          </Route>
                          
                          {/* Route 404 - Catch all */}
                          <Route path="*" element={
                            <Layout>
                              <div className="flex items-center justify-center min-h-screen">
                                <div className="text-center">
                                  <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                                  <p className="text-gray-600 mb-8">Page non trouvée</p>
                                  <a 
                                    href="/" 
                                    className="bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors"
                                  >
                                    Retour à l'accueil
                                  </a>
                                </div>
                              </div>
                            </Layout>
                          } />
                        </Routes>
                        
                                              </div>
                    </Router>
                    </PWAProvider>
                  </ReaderProvider>
                </AuthorProvider>
              </NotificationProvider>
            </CartProvider>
          </BookProvider>
        </AuthProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}

export default App;
