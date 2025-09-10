import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useBooks } from '../../contexts/BookContext';
import { useCart } from '../../contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ShoppingCart, User, Menu, X, 
  BookOpen, LogOut, Settings, ChevronDown, Heart, Smartphone, Bell
} from 'lucide-react';
import NotificationBell from '../Notifications/NotificationBell';
import InstallPrompt from '../PWA/InstallPrompt';
import NotificationManager from '../PWA/NotificationManager';
import CacheManager from '../PWA/CacheManager';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { favorites } = useBooks();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/search', label: 'Catalogue' },
    ...(isAuthenticated ? [{ path: '/library', label: 'Ma Bibliothèque' }] : []),
    ...(isAdmin ? [{ path: '/admin', label: 'Administration' }] : [])
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const renderNavLink = (item) => (
    <Link
      key={item.path}
      to={item.path}
      onClick={() => setIsMobileMenuOpen(false)}
      className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
        location.pathname === item.path
          ? 'text-yellow-300 bg-blue-800/40'
          : 'text-white hover:text-yellow-300 hover:bg-blue-800/40'
      }`}
    >
      {item.label}
      {location.pathname === item.path && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 bg-blue-800/40 rounded-xl -z-10"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </Link>
  );

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-blue-700/90 to-indigo-600/90 backdrop-blur-md shadow-md border-b border-blue-500/20 text-white' 
          : 'bg-gradient-to-r from-blue-700/80 to-indigo-600/80 backdrop-blur-sm text-white'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
              <BookOpen className="h-8 w-8 text-yellow-300" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
              OpenBooks
            </span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map(renderNavLink)}
          </nav>

          {/* Search Bar Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Rechercher un livre..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-modern pl-12 pr-4 text-gray-800"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <LanguageSelector />

            {/* PWA Components */}
            <div className="flex items-center space-x-2">
              <InstallPrompt />
              <NotificationManager />
              <CacheManager />
            </div>

            {/* Notifications */}
            {isAuthenticated && <NotificationBell />}

            {/* Favorites */}
            {isAuthenticated && (
              <Link to="/favorites" aria-label="Favoris" className="relative p-2 text-white hover:text-yellow-300 transition">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Heart className="h-6 w-6" />
                </motion.div>
                {favorites.length > 0 && (
                  <motion.span 
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" aria-label="Panier" className="relative p-2 text-white hover:text-yellow-300 transition">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <ShoppingCart className="h-6 w-6" />
              </motion.div>
              {getItemCount() > 0 && (
                <motion.span 
                  className="absolute -top-1 -right-1 bg-yellow-400 text-gray-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {getItemCount()}
                </motion.span>
              )}
            </Link>

            {/* Authenticated User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-xl hover:bg-blue-800/40 transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-gray-900 font-medium text-sm">
                      {user?.firstName?.[0] || user?.email?.[0]}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{user?.firstName || user?.email}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </motion.button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 bg-gradient-to-b from-blue-700/90 to-indigo-600/90 rounded-2xl shadow-lg border border-blue-500/20 py-2 z-50 text-white"
                    >
                      <div className="px-4 py-3 border-b border-blue-500/20">
                        <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                        <p className="text-xs text-gray-200">{user?.email}</p>
                      </div>
                      <div className="py-2">
                        <Link to="/profile" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <User className="h-4 w-4 mr-3" /> Mon Profil
                        </Link>
                        <Link to="/library" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <BookOpen className="h-4 w-4 mr-3" /> Ma Bibliothèque
                        </Link>
                        <Link to="/favorites" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <Heart className="h-4 w-4 mr-3" /> Mes Favoris
                        </Link>
                        <Link to="/notifications" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <Bell className="h-4 w-4 mr-3" /> Notifications
                        </Link>
                        <Link to="/author" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <BookOpen className="h-4 w-4 mr-3" /> Dashboard Auteur
                        </Link>
                        <Link to="/pwa" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                          <Smartphone className="h-4 w-4 mr-3" /> Gestion PWA
                        </Link>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm hover:bg-blue-800/40 rounded-xl">
                            <Settings className="h-4 w-4 mr-3" /> Administration
                          </Link>
                        )}
                      </div>
                      <div className="border-t border-blue-500/20 pt-2">
                        <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:bg-red-600/30 rounded-xl">
                          <LogOut className="h-4 w-4 mr-3" /> Déconnexion
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-white hover:text-yellow-300 font-medium">Connexion</Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2 bg-yellow-400 text-gray-900 hover:bg-yellow-500">Inscription</Link>
              </div>
            )}

            {/* Mobile Menu */}
            <button
              aria-label="Menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-blue-800/40 transition"
            >
              <motion.div animate={{ rotate: isMobileMenuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden pb-4">
              <form onSubmit={handleSearch} className="mt-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher un livre..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-modern pl-12 pr-4 text-gray-800"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Links */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden pb-4 border-t border-blue-500/20 pt-4">
              <nav className="flex flex-col space-y-1">
                {navItems.map(renderNavLink)}
                {isAuthenticated && (
                  <button onClick={handleLogout} className="text-left px-4 py-3 text-red-400 hover:bg-red-600/30 rounded-xl">
                    Déconnexion
                  </button>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
