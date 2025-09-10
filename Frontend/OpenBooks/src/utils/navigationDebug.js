// Utilitaire pour diagnostiquer les problèmes de navigation
export const debugNavigation = {
  // Vérifier si une route existe
  checkRoute: (pathname, routes) => {
    console.log('🔍 Vérification de la route:', pathname);
    console.log('📋 Routes disponibles:', routes);
    
    const routeExists = routes.some(route => {
      if (route.path === pathname) return true;
      if (route.children) {
        return route.children.some(child => child.path === pathname);
      }
      return false;
    });
    
    console.log('✅ Route existe:', routeExists);
    return routeExists;
  },

  // Vérifier l'état d'authentification
  checkAuth: (authState) => {
    console.log('🔐 État d\'authentification:', {
      isAuthenticated: authState.isAuthenticated,
      isAdmin: authState.isAdmin,
      loading: authState.loading,
      user: authState.user
    });
  },

  // Vérifier les permissions pour une route
  checkPermissions: (pathname, authState) => {
    const protectedRoutes = ['/library', '/profile'];
    const adminRoutes = ['/admin'];
    
    if (protectedRoutes.includes(pathname)) {
      console.log('🛡️ Route protégée détectée:', pathname);
      console.log('🔑 Authentification requise:', authState.isAuthenticated);
    }
    
    if (adminRoutes.includes(pathname)) {
      console.log('👑 Route admin détectée:', pathname);
      console.log('👑 Droits admin:', authState.isAdmin);
    }
  },

  // Logger les changements de route
  logRouteChange: (from, to) => {
    console.log('🔄 Changement de route:', { from, to });
  },

  // Vérifier les erreurs de navigation
  checkNavigationErrors: (error) => {
    console.error('❌ Erreur de navigation:', error);
    
    if (error.message.includes('Cannot read properties of undefined')) {
      console.log('💡 Suggestion: Vérifiez que le composant existe et est correctement importé');
    }
    
    if (error.message.includes('Element type is invalid')) {
      console.log('💡 Suggestion: Vérifiez les imports des composants');
    }
  }
};

// Configuration des routes pour le debug
export const routeConfig = {
  public: ['/', '/login', '/register', '/search', '/cart', '/books/:id'],
  protected: ['/library', '/profile'],
  admin: ['/admin']
};

// Fonction pour tester la navigation
export const testNavigation = (navigate, routes) => {
  console.log('🧪 Test de navigation...');
  
  routes.forEach(route => {
    try {
      navigate(route);
      console.log(`✅ Navigation vers ${route} réussie`);
    } catch (error) {
      console.error(`❌ Erreur navigation vers ${route}:`, error);
    }
  });
};
