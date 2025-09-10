import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { debugNavigation, routeConfig, testNavigation } from '../../utils/navigationDebug';

const NavigationDebug = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, user, loading } = useAuth();

  const testRoutes = [
    { path: '/', label: 'Accueil' },
    { path: '/search', label: 'Recherche' },
    { path: '/cart', label: 'Panier' },
    { path: '/login', label: 'Connexion' },
    { path: '/register', label: 'Inscription' },
    { path: '/library', label: 'Bibliothèque (Protégé)' },
    { path: '/profile', label: 'Profil (Protégé)' },
    { path: '/admin', label: 'Admin (Admin)' },
  ];

  const handleRouteTest = (path) => {
    console.log('🧪 Test de navigation vers:', path);
    debugNavigation.checkPermissions(path, { isAuthenticated, isAdmin, loading, user });
    
    try {
      navigate(path);
      console.log('✅ Navigation réussie vers:', path);
    } catch (error) {
      console.error('❌ Erreur de navigation vers:', path, error);
      debugNavigation.checkNavigationErrors(error);
    }
  };

  const runFullTest = () => {
    console.log('🚀 Test complet de navigation...');
    const allRoutes = testRoutes.map(route => route.path);
    testNavigation(navigate, allRoutes);
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border max-w-sm z-50">
      <h3 className="font-bold text-sm mb-2">Debug Navigation</h3>
      
      <div className="text-xs mb-3 space-y-1">
        <p><strong>Route actuelle:</strong> {location.pathname}</p>
        <p><strong>Authentifié:</strong> {isAuthenticated ? 'Oui' : 'Non'}</p>
        <p><strong>Admin:</strong> {isAdmin ? 'Oui' : 'Non'}</p>
        <p><strong>Loading:</strong> {loading ? 'Oui' : 'Non'}</p>
        <p><strong>User:</strong> {user ? user.email : 'Aucun'}</p>
      </div>

      <div className="space-y-1 mb-3">
        <button
          onClick={runFullTest}
          className="w-full bg-blue-500 text-white px-2 py-1 text-xs rounded hover:bg-blue-600 transition-colors"
        >
          Test Complet
        </button>
      </div>

      <div className="space-y-1 max-h-40 overflow-y-auto">
        {testRoutes.map((route) => (
          <button
            key={route.path}
            onClick={() => handleRouteTest(route.path)}
            className={`block w-full text-left px-2 py-1 text-xs rounded transition-colors ${
              location.pathname === route.path
                ? 'bg-primary-100 text-primary-700'
                : 'hover:bg-gray-100'
            }`}
          >
            {route.label}
          </button>
        ))}
      </div>
      
      <div className="mt-3 pt-2 border-t border-gray-200">
        <button
          onClick={() => {
            debugNavigation.checkAuth({ isAuthenticated, isAdmin, loading, user });
            debugNavigation.checkRoute(location.pathname, routeConfig);
          }}
          className="w-full bg-gray-500 text-white px-2 py-1 text-xs rounded hover:bg-gray-600 transition-colors"
        >
          Debug Console
        </button>
      </div>
    </div>
  );
};

export default NavigationDebug;
