import { createContext, useContext, useState, useEffect } from 'react';

const I18nContext = createContext();

// Traductions
const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    search: 'Recherche',
    library: 'Bibliothèque',
    cart: 'Panier',
    profile: 'Profil',
    admin: 'Administration',
    logout: 'Déconnexion',
    login: 'Connexion',
    register: 'Inscription',

    // Accueil
    welcome: 'Bienvenue sur OpenBooks',
    discoverBooks: 'Découvrez des milliers de livres numériques',
    exploreCatalog: 'Explorer le catalogue',
    featuredBooks: 'Livres en vedette',
    newReleases: 'Nouvelles sorties',
    bestSellers: 'Meilleures ventes',
    categories: 'Catégories',

    // Recherche
    searchPlaceholder: 'Rechercher un livre, un auteur...',
    filters: 'Filtres',
    sortBy: 'Trier par',
    price: 'Prix',
    rating: 'Note',
    popularity: 'Popularité',
    date: 'Date',
    category: 'Catégorie',
    author: 'Auteur',
    clearFilters: 'Effacer les filtres',
    noResults: 'Aucun résultat trouvé',

    // Livres
    book: 'Livre',
    books: 'Livres',
    title: 'Titre',
    description: 'Description',
    reviews: 'Avis',
    addToCart: 'Ajouter au panier',
    buyNow: 'Acheter maintenant',
    readSample: 'Lire un extrait',
    addToFavorites: 'Ajouter aux favoris',
    removeFromFavorites: 'Retirer des favoris',
    share: 'Partager',
    download: 'Télécharger',

    // Panier
    cartEmpty: 'Votre panier est vide',
    cartItems: 'articles dans le panier',
    subtotal: 'Sous-total',
    total: 'Total',
    checkout: 'Commander',
    continueShopping: 'Continuer les achats',
    removeItem: 'Retirer',
    updateQuantity: 'Mettre à jour la quantité',

    // Paiement
    payment: 'Paiement',
    paymentMethod: 'Méthode de paiement',
    orangeMoney: 'Orange Money',
    mobileMoney: 'Mobile Money',
    creditCard: 'Carte de crédit',
    pay: 'Payer',
    paymentProcessing: 'Traitement du paiement...',
    paymentSuccess: 'Paiement réussi !',
    paymentFailed: 'Paiement échoué',
    paymentPending: 'Paiement en attente',

    // Bibliothèque
    myBooks: 'Mes livres',
    readingProgress: 'Progression de lecture',
    bookmarks: 'Marque-pages',
    annotations: 'Annotations',
    continueReading: 'Continuer la lecture',
    recentlyRead: 'Lus récemment',
    downloaded: 'Téléchargés',
    favorites: 'Favoris',

    // Lecteur
    reader: 'Lecteur',
    page: 'Page',
    of: 'sur',
    zoom: 'Zoom',
    fullscreen: 'Plein écran',
    exitFullscreen: 'Quitter le plein écran',
    bookmark: 'Marque-page',
    addBookmark: 'Ajouter un marque-page',
    removeBookmark: 'Retirer le marque-page',
    annotation: 'Annotation',
    addAnnotation: 'Ajouter une annotation',
    searchInBook: 'Rechercher dans le livre',

    // Profil
    personalInfo: 'Informations personnelles',
    editProfile: 'Modifier le profil',
    saveChanges: 'Sauvegarder les modifications',
    changePassword: 'Changer le mot de passe',
    currentPassword: 'Mot de passe actuel',
    newPassword: 'Nouveau mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    updatePassword: 'Mettre à jour le mot de passe',

    // Administration
    dashboard: 'Tableau de bord',
    users: 'Utilisateurs',
    orders: 'Commandes',
    promotions: 'Promotions',
    statistics: 'Statistiques',
    settings: 'Paramètres',

    // Notifications
    notifications: 'Notifications',
    markAsRead: 'Marquer comme lu',
    markAllAsRead: 'Tout marquer comme lu',
    deleteNotification: 'Supprimer la notification',
    noNotifications: 'Aucune notification',

    // Messages généraux
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    warning: 'Attention',
    info: 'Information',
    confirm: 'Confirmer',
    cancel: 'Annuler',
    save: 'Sauvegarder',
    edit: 'Modifier',
    delete: 'Supprimer',
    create: 'Créer',
    update: 'Mettre à jour',
    close: 'Fermer',
    back: 'Retour',
    next: 'Suivant',
    previous: 'Précédent',
    submit: 'Soumettre',
    reset: 'Réinitialiser',

    // Temps
    today: 'Aujourd\'hui',
    yesterday: 'Hier',
    daysAgo: 'il y a {count} jours',
    hoursAgo: 'il y a {count} heures',
    minutesAgo: 'il y a {count} minutes',
    justNow: 'à l\'instant',

    // Formulaires
    required: 'Requis',
    invalid: 'Invalide',
    email: 'Email',
    password: 'Mot de passe',
    firstName: 'Prénom',
    lastName: 'Nom',
    phone: 'Téléphone',
    address: 'Adresse',
    city: 'Ville',
    country: 'Pays',
    postalCode: 'Code postal',

    // Validation
    fieldRequired: 'Ce champ est requis',
    invalidEmail: 'Email invalide',
    passwordTooShort: 'Le mot de passe doit contenir au moins 8 caractères',
    passwordsDoNotMatch: 'Les mots de passe ne correspondent pas',
    invalidPhone: 'Numéro de téléphone invalide',

    // Erreurs
    somethingWentWrong: 'Quelque chose s\'est mal passé',
    tryAgain: 'Réessayer',
    networkError: 'Erreur de réseau',
    serverError: 'Erreur du serveur',
    unauthorized: 'Non autorisé',
    forbidden: 'Interdit',
    notFound: 'Non trouvé',
    conflict: 'Conflit',
    tooManyRequests: 'Trop de requêtes',

    // Succès
    operationSuccessful: 'Opération réussie',
    savedSuccessfully: 'Sauvegardé avec succès',
    updatedSuccessfully: 'Mis à jour avec succès',
    deletedSuccessfully: 'Supprimé avec succès',
    createdSuccessfully: 'Créé avec succès',

    // Cookies
    cookieConsent: 'Gestion des cookies',
    cookieMessage: 'Nous utilisons des cookies pour améliorer votre expérience',
    acceptAll: 'Tout accepter',
    rejectAll: 'Tout refuser',
    preferences: 'Préférences',
    necessary: 'Nécessaires',
    analytics: 'Analyse',
    marketing: 'Marketing',
    savePreferences: 'Sauvegarder les préférences',

    // PWA
    installApp: 'Installer l\'application',
    installMessage: 'Installez OpenBooks pour une meilleure expérience',
    install: 'Installer',
    notNow: 'Pas maintenant',
    updateAvailable: 'Mise à jour disponible',
    updateMessage: 'Une nouvelle version d\'OpenBooks est disponible',
    updateNow: 'Mettre à jour maintenant',
    reload: 'Recharger',

    // Sécurité
    securityWarning: 'Avertissement de sécurité',
    unauthorizedAction: 'Action non autorisée détectée',
    screenshotBlocked: 'Capture d\'écran / Impression bloquée',
    antiPiracyActive: 'Protection anti-piratage activée',
    copyNotAllowed: 'La copie n\'est pas autorisée',
    printNotAllowed: 'L\'impression n\'est pas autorisée',
    understand: 'J\'ai compris'
  },

  en: {
    // Navigation
    home: 'Home',
    search: 'Search',
    library: 'Library',
    cart: 'Cart',
    profile: 'Profile',
    admin: 'Administration',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',

    // Home
    welcome: 'Welcome to OpenBooks',
    discoverBooks: 'Discover thousands of digital books',
    exploreCatalog: 'Explore catalog',
    featuredBooks: 'Featured Books',
    newReleases: 'New Releases',
    bestSellers: 'Best Sellers',
    categories: 'Categories',

    // Search
    searchPlaceholder: 'Search for a book, author...',
    filters: 'Filters',
    sortBy: 'Sort by',
    price: 'Price',
    rating: 'Rating',
    popularity: 'Popularity',
    date: 'Date',
    category: 'Category',
    author: 'Author',
    clearFilters: 'Clear filters',
    noResults: 'No results found',

    // Books
    book: 'Book',
    books: 'Books',
    title: 'Title',
    description: 'Description',
    reviews: 'Reviews',
    addToCart: 'Add to cart',
    buyNow: 'Buy now',
    readSample: 'Read sample',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    share: 'Share',
    download: 'Download',

    // Cart
    cartEmpty: 'Your cart is empty',
    cartItems: 'items in cart',
    subtotal: 'Subtotal',
    total: 'Total',
    checkout: 'Checkout',
    continueShopping: 'Continue shopping',
    removeItem: 'Remove',
    updateQuantity: 'Update quantity',

    // Payment
    payment: 'Payment',
    paymentMethod: 'Payment method',
    orangeMoney: 'Orange Money',
    mobileMoney: 'Mobile Money',
    creditCard: 'Credit Card',
    pay: 'Pay',
    paymentProcessing: 'Processing payment...',
    paymentSuccess: 'Payment successful!',
    paymentFailed: 'Payment failed',
    paymentPending: 'Payment pending',

    // Library
    myBooks: 'My books',
    readingProgress: 'Reading progress',
    bookmarks: 'Bookmarks',
    annotations: 'Annotations',
    continueReading: 'Continue reading',
    recentlyRead: 'Recently read',
    downloaded: 'Downloaded',
    favorites: 'Favorites',

    // Reader
    reader: 'Reader',
    page: 'Page',
    of: 'of',
    zoom: 'Zoom',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit fullscreen',
    bookmark: 'Bookmark',
    addBookmark: 'Add bookmark',
    removeBookmark: 'Remove bookmark',
    annotation: 'Annotation',
    addAnnotation: 'Add annotation',
    searchInBook: 'Search in book',

    // Profile
    personalInfo: 'Personal information',
    editProfile: 'Edit profile',
    saveChanges: 'Save changes',
    changePassword: 'Change password',
    currentPassword: 'Current password',
    newPassword: 'New password',
    confirmPassword: 'Confirm password',
    updatePassword: 'Update password',

    // Administration
    dashboard: 'Dashboard',
    users: 'Users',
    orders: 'Orders',
    promotions: 'Promotions',
    statistics: 'Statistics',
    settings: 'Settings',

    // Notifications
    notifications: 'Notifications',
    markAsRead: 'Mark as read',
    markAllAsRead: 'Mark all as read',
    deleteNotification: 'Delete notification',
    noNotifications: 'No notifications',

    // General messages
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
    confirm: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    create: 'Create',
    update: 'Update',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    reset: 'Reset',

    // Time
    today: 'Today',
    yesterday: 'Yesterday',
    daysAgo: '{count} days ago',
    hoursAgo: '{count} hours ago',
    minutesAgo: '{count} minutes ago',
    justNow: 'Just now',

    // Forms
    required: 'Required',
    invalid: 'Invalid',
    email: 'Email',
    password: 'Password',
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone',
    address: 'Address',
    city: 'City',
    country: 'Country',
    postalCode: 'Postal code',

    // Validation
    fieldRequired: 'This field is required',
    invalidEmail: 'Invalid email',
    passwordTooShort: 'Password must be at least 8 characters',
    passwordsDoNotMatch: 'Passwords do not match',
    invalidPhone: 'Invalid phone number',

    // Errors
    somethingWentWrong: 'Something went wrong',
    tryAgain: 'Try again',
    networkError: 'Network error',
    serverError: 'Server error',
    unauthorized: 'Unauthorized',
    forbidden: 'Forbidden',
    notFound: 'Not found',
    conflict: 'Conflict',
    tooManyRequests: 'Too many requests',

    // Success
    operationSuccessful: 'Operation successful',
    savedSuccessfully: 'Saved successfully',
    updatedSuccessfully: 'Updated successfully',
    deletedSuccessfully: 'Deleted successfully',
    createdSuccessfully: 'Created successfully',

    // Cookies
    cookieConsent: 'Cookie management',
    cookieMessage: 'We use cookies to improve your experience',
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    preferences: 'Preferences',
    necessary: 'Necessary',
    analytics: 'Analytics',
    marketing: 'Marketing',
    savePreferences: 'Save preferences',

    // PWA
    installApp: 'Install app',
    installMessage: 'Install OpenBooks for a better experience',
    install: 'Install',
    notNow: 'Not now',
    updateAvailable: 'Update available',
    updateMessage: 'A new version of OpenBooks is available',
    updateNow: 'Update now',
    reload: 'Reload',

    // Security
    securityWarning: 'Security warning',
    unauthorizedAction: 'Unauthorized action detected',
    screenshotBlocked: 'Screenshot / Print blocked',
    antiPiracyActive: 'Anti-piracy protection active',
    copyNotAllowed: 'Copy is not allowed',
    printNotAllowed: 'Print is not allowed',
    understand: 'I understand'
  }
};

export const I18nProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');
  const [t] = useState(() => (key, params = {}) => {
    let translation = translations[language][key] || key;
    
    // Remplacer les paramètres dans la traduction
    Object.keys(params).forEach(param => {
      translation = translation.replace(`{${param}}`, params[param]);
    });
    
    return translation;
  });

  useEffect(() => {
    // Charger la langue depuis localStorage
    const savedLanguage = localStorage.getItem('openbooks_language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (newLanguage) => {
    if (translations[newLanguage]) {
      setLanguage(newLanguage);
      localStorage.setItem('openbooks_language', newLanguage);
      
      // Mettre à jour la direction du texte si nécessaire
      document.documentElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = newLanguage;
    }
  };

  const getAvailableLanguages = () => {
    return [
      { code: 'fr', name: 'Français', flag: '🇫🇷' },
      { code: 'en', name: 'English', flag: '🇬🇧' }
    ];
  };

  const getCurrentLanguage = () => {
    return getAvailableLanguages().find(lang => lang.code === language);
  };

  const formatDate = (date, options = {}) => {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    return new Date(date).toLocaleDateString(language, { ...defaultOptions, ...options });
  };

  const formatNumber = (number, options = {}) => {
    const defaultOptions = {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    };
    
    return new Intl.NumberFormat(language, { ...defaultOptions, ...options }).format(number);
  };

  const formatCurrency = (amount, currency = 'XOF', options = {}) => {
    const defaultOptions = {
      style: 'currency',
      currency: currency
    };
    
    return new Intl.NumberFormat(language, { ...defaultOptions, ...options }).format(amount);
  };

  const formatRelativeTime = (date) => {
    const now = new Date();
    const targetDate = new Date(date);
    const diffTime = Math.abs(now - targetDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.ceil(diffTime / (1000 * 60));

    if (diffDays === 0) {
      if (diffHours === 0) {
        if (diffMinutes === 0) {
          return t('justNow');
        }
        return t('minutesAgo', { count: diffMinutes });
      }
      return t('hoursAgo', { count: diffHours });
    } else if (diffDays === 1) {
      return t('yesterday');
    } else {
      return t('daysAgo', { count: diffDays });
    }
  };

  const value = {
    language,
    t,
    changeLanguage,
    getAvailableLanguages,
    getCurrentLanguage,
    formatDate,
    formatNumber,
    formatCurrency,
    formatRelativeTime,
    isRTL: language === 'ar'
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};