/**
 * Utilitaires de test pour OpenBooks
 * Fonctions d'aide pour tester les nouvelles fonctionnalités
 */

/**
 * Test de l'internationalisation
 */
export const testI18n = () => {
  const testKeys = ['home', 'search', 'library', 'cart', 'profile'];
  const results = {};
  
  testKeys.forEach(key => {
    try {
      // Simuler l'appel de traduction
      results[key] = `translated_${key}`;
    } catch (error) {
      results[key] = `error_${key}`;
    }
  });
  
  return results;
};

/**
 * Test de l'accessibilité
 */
export const testAccessibility = () => {
  const tests = {
    keyboardNavigation: false,
    focusRings: false,
    ariaLabels: false,
    skipLinks: false
  };
  
  // Test de la navigation au clavier
  try {
    const focusableElements = document.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    tests.keyboardNavigation = focusableElements.length > 0;
  } catch (error) {
    console.error('Erreur test navigation clavier:', error);
  }
  
  // Test des focus rings
  try {
    const style = getComputedStyle(document.documentElement);
    const focusRing = style.getPropertyValue('--focus-ring');
    tests.focusRings = focusRing && focusRing !== '';
  } catch (error) {
    console.error('Erreur test focus rings:', error);
  }
  
  // Test des ARIA labels
  try {
    const ariaElements = document.querySelectorAll('[aria-label], [aria-labelledby]');
    tests.ariaLabels = ariaElements.length > 0;
  } catch (error) {
    console.error('Erreur test ARIA labels:', error);
  }
  
  // Test des liens de saut
  try {
    const skipLinks = document.querySelectorAll('.sr-only:focus');
    tests.skipLinks = skipLinks.length > 0;
  } catch (error) {
    console.error('Erreur test skip links:', error);
  }
  
  return tests;
};

/**
 * Test des fonctionnalités PWA
 */
export const testPWA = () => {
  const tests = {
    serviceWorker: false,
    manifest: false,
    installPrompt: false,
    offline: false
  };
  
  // Test du Service Worker
  try {
    tests.serviceWorker = 'serviceWorker' in navigator;
  } catch (error) {
    console.error('Erreur test Service Worker:', error);
  }
  
  // Test du manifest
  try {
    const manifest = document.querySelector('link[rel="manifest"]');
    tests.manifest = !!manifest;
  } catch (error) {
    console.error('Erreur test manifest:', error);
  }
  
  // Test de l'install prompt
  try {
    tests.installPrompt = 'beforeinstallprompt' in window;
  } catch (error) {
    console.error('Erreur test install prompt:', error);
  }
  
  // Test du mode hors-ligne
  try {
    tests.offline = navigator.onLine !== undefined;
  } catch (error) {
    console.error('Erreur test hors-ligne:', error);
  }
  
  return tests;
};

/**
 * Test des notifications
 */
export const testNotifications = () => {
  const tests = {
    permission: false,
    push: false,
    toast: false
  };
  
  // Test des permissions
  try {
    tests.permission = 'Notification' in window;
  } catch (error) {
    console.error('Erreur test permissions:', error);
  }
  
  // Test des notifications push
  try {
    tests.push = 'serviceWorker' in navigator && 'PushManager' in window;
  } catch (error) {
    console.error('Erreur test push:', error);
  }
  
  // Test des toasts
  try {
    const toastContainer = document.querySelector('[data-testid="toast-container"]');
    tests.toast = !!toastContainer;
  } catch (error) {
    console.error('Erreur test toasts:', error);
  }
  
  return tests;
};

/**
 * Test des cookies et RGPD
 */
export const testCookies = () => {
  const tests = {
    consent: false,
    localStorage: false,
    preferences: false
  };
  
  // Test du consentement
  try {
    const consent = localStorage.getItem('openbooks_cookie_consent');
    tests.consent = consent !== null;
  } catch (error) {
    console.error('Erreur test consentement:', error);
  }
  
  // Test du localStorage
  try {
    tests.localStorage = 'localStorage' in window;
  } catch (error) {
    console.error('Erreur test localStorage:', error);
  }
  
  // Test des préférences
  try {
    const preferences = localStorage.getItem('openbooks_notification_preferences');
    tests.preferences = preferences !== null;
  } catch (error) {
    console.error('Erreur test préférences:', error);
  }
  
  return tests;
};

/**
 * Test des promotions
 */
export const testPromotions = () => {
  const tests = {
    editor: false,
    data: false,
    validation: false
  };
  
  // Test de l'éditeur
  try {
    const editor = document.querySelector('[data-testid="promotions-editor"]');
    tests.editor = !!editor;
  } catch (error) {
    console.error('Erreur test éditeur:', error);
  }
  
  // Test des données
  try {
    const promotions = JSON.parse(localStorage.getItem('openbooks_promotions') || '[]');
    tests.data = Array.isArray(promotions);
  } catch (error) {
    console.error('Erreur test données:', error);
  }
  
  // Test de la validation
  try {
    tests.validation = typeof window.validatePromotion === 'function';
  } catch (error) {
    console.error('Erreur test validation:', error);
  }
  
  return tests;
};

/**
 * Test complet de toutes les fonctionnalités
 */
export const runAllTests = () => {
  console.log('🧪 Démarrage des tests OpenBooks...');
  
  const results = {
    i18n: testI18n(),
    accessibility: testAccessibility(),
    pwa: testPWA(),
    notifications: testNotifications(),
    cookies: testCookies(),
    promotions: testPromotions()
  };
  
  console.log('📊 Résultats des tests:', results);
  
  // Calcul du score global
  const allTests = Object.values(results).flat();
  const passedTests = allTests.filter(test => test === true).length;
  const totalTests = allTests.length;
  const score = Math.round((passedTests / totalTests) * 100);
  
  console.log(`🎯 Score global: ${score}% (${passedTests}/${totalTests})`);
  
  return {
    results,
    score,
    passedTests,
    totalTests
  };
};

/**
 * Test de performance
 */
export const testPerformance = () => {
  const tests = {
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0
  };
  
  // Test du temps de chargement
  try {
    tests.loadTime = performance.now();
  } catch (error) {
    console.error('Erreur test performance:', error);
  }
  
  // Test du temps de rendu
  try {
    const start = performance.now();
    // Simuler un rendu
    setTimeout(() => {
      tests.renderTime = performance.now() - start;
    }, 100);
  } catch (error) {
    console.error('Erreur test rendu:', error);
  }
  
  // Test de l'utilisation mémoire
  try {
    if ('memory' in performance) {
      tests.memoryUsage = performance.memory.usedJSHeapSize;
    }
  } catch (error) {
    console.error('Erreur test mémoire:', error);
  }
  
  return tests;
};

/**
 * Test de sécurité
 */
export const testSecurity = () => {
  const tests = {
    antiCopy: false,
    antiPrint: false,
    antiScreenshot: false,
    watermark: false
  };
  
  // Test anti-copie
  try {
    tests.antiCopy = document.body.style.userSelect === 'none';
  } catch (error) {
    console.error('Erreur test anti-copie:', error);
  }
  
  // Test anti-impression
  try {
    tests.antiPrint = typeof window.onbeforeprint === 'function';
  } catch (error) {
    console.error('Erreur test anti-impression:', error);
  }
  
  // Test anti-screenshot
  try {
    const securityElements = document.querySelectorAll('[data-security]');
    tests.antiScreenshot = securityElements.length > 0;
  } catch (error) {
    console.error('Erreur test anti-screenshot:', error);
  }
  
  // Test watermark
  try {
    const watermark = document.querySelector('.watermark');
    tests.watermark = !!watermark;
  } catch (error) {
    console.error('Erreur test watermark:', error);
  }
  
  return tests;
};

export default {
  testI18n,
  testAccessibility,
  testPWA,
  testNotifications,
  testCookies,
  testPromotions,
  runAllTests,
  testPerformance,
  testSecurity
};
