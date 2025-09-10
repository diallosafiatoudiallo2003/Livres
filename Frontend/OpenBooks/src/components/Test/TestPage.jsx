import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX, 
  ArrowUp, 
  Gift, 
  Settings,
  TestTube,
  CheckCircle,
  AlertCircle,
  Info,
  Play,
  BarChart3
} from 'lucide-react';
import { useI18n } from '../../contexts/I18nContext';
import PromotionsEditor from '../Admin/PromotionsEditor';
import NotificationPreferences from '../Notifications/NotificationPreferences';
import { runAllTests, testPerformance, testSecurity } from '../../utils/testUtils';

const TestPage = () => {
  const { t, language, changeLanguage, getAvailableLanguages, formatDate, formatCurrency } = useI18n();
  const [showPromotionsEditor, setShowPromotionsEditor] = useState(false);
  const [showNotificationPreferences, setShowNotificationPreferences] = useState(false);
  const [testData] = useState({
    sampleDate: new Date(),
    sampleAmount: 1500,
    samplePromotions: [
      {
        id: '1',
        title: 'Promotion Été 2024',
        description: '20% de réduction sur tous les livres',
        discountType: 'percentage',
        discountValue: 20,
        startDate: '2024-06-01T00:00:00.000Z',
        endDate: '2024-08-31T23:59:59.000Z',
        isActive: true,
        currentUses: 45,
        maxUses: 100
      },
      {
        id: '2',
        title: 'Offre Spéciale',
        description: '5€ de réduction sur les nouveautés',
        discountType: 'fixed',
        discountValue: 5,
        startDate: '2024-07-01T00:00:00.000Z',
        endDate: '2024-07-31T23:59:59.000Z',
        isActive: true,
        currentUses: 12,
        maxUses: 50
      }
    ]
  });

  const testAccessibilityFeatures = () => {
    // Test des fonctionnalités d'accessibilité
    document.body.classList.toggle('high-contrast');
    setTimeout(() => {
      document.body.classList.toggle('high-contrast');
    }, 2000);
  };

  const testInternationalization = () => {
    // Test du changement de langue
    const newLang = language === 'fr' ? 'en' : 'fr';
    changeLanguage(newLang);
  };

  const testNotifications = () => {
    // Test des notifications
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Test OpenBooks', {
        body: 'Ceci est un test de notification',
        icon: '/favicon.ico'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6">
            <TestTube className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('test')} - Page de Test des Fonctionnalités
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cette page permet de tester toutes les nouvelles fonctionnalités implémentées : 
            internationalisation, accessibilité, éditeur de promotions, et plus encore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section Internationalisation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Internationalisation (i18n)</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Langue actuelle</h3>
                <p className="text-gray-600">
                  {language === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}
              </p>
            </div>
            
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Traductions test</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Accueil:</strong> {t('home')}</p>
                  <p><strong>Recherche:</strong> {t('search')}</p>
                  <p><strong>Bibliothèque:</strong> {t('library')}</p>
                  <p><strong>Panier:</strong> {t('cart')}</p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Formatage</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Date:</strong> {formatDate(testData.sampleDate)}</p>
                  <p><strong>Montant:</strong> {formatCurrency(testData.sampleAmount)}</p>
                </div>
              </div>

              <motion.button
                onClick={testInternationalization}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Globe className="w-5 h-5" />
                <span>Changer de langue</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Section Accessibilité */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Accessibilité</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Fonctionnalités disponibles</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Navigation au clavier</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Liens de saut d'accessibilité</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Contraste élevé</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Mouvement réduit</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>ARIA labels</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Test des fonctionnalités</h3>
                <div className="space-y-2">
              <p className="text-sm text-gray-600">
                    Utilisez la touche Tab pour naviguer et voir les focus rings
              </p>
              <p className="text-sm text-gray-600">
                    Les contrôles d'accessibilité sont disponibles en bas à droite
              </p>
            </div>
              </div>

              <motion.button
                onClick={testAccessibilityFeatures}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-cyan-700 transition-all duration-200 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Eye className="w-5 h-5" />
                <span>Tester l'accessibilité</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Section Éditeur de Promotions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Éditeur de Promotions</h2>
          </div>
          
          <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Promotions existantes</h3>
                <div className="space-y-3">
                  {testData.samplePromotions.map((promo) => (
                    <div key={promo.id} className="p-3 bg-white rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{promo.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          promo.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {promo.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{promo.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>
                          {promo.discountType === 'percentage' ? `${promo.discountValue}%` : `${promo.discountValue}€`}
                        </span>
                        <span>{promo.currentUses}/{promo.maxUses} utilisations</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                onClick={() => setShowPromotionsEditor(true)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 px-6 rounded-lg font-medium hover:from-purple-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Gift className="w-5 h-5" />
                <span>Ouvrir l'éditeur</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Section Préférences de Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Préférences de Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Fonctionnalités</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Types de notifications configurables</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Fréquence personnalisable</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Canaux multiples (app, email, push)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Heures de silence</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Limites de notifications</span>
                  </li>
                </ul>
              </div>

              <motion.button
                onClick={() => setShowNotificationPreferences(true)}
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-6 rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transition-all duration-200 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Settings className="w-5 h-5" />
                <span>Configurer les préférences</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Section Informations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
              <Info className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Informations sur les Tests</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Comment tester</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Utilisez la navigation au clavier (Tab, Shift+Tab, Entrée, Espace)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Testez le changement de langue et vérifiez les traductions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Ouvrez l'éditeur de promotions et créez/modifiez des promotions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Configurez vos préférences de notifications</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Fonctionnalités implémentées</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Support français/anglais complet</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Accessibilité WCAG 2.1 AA</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Gestionnaire de promotions admin</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Système de préférences de notifications</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Section Tests Automatiques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Tests Automatiques</h2>
            </div>
            
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <motion.button
              onClick={() => {
                console.log('🧪 Lancement des tests complets...');
                const results = runAllTests();
                console.log('📊 Résultats:', results);
              }}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 px-6 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Play className="w-5 h-5" />
              <span>Tous les tests</span>
            </motion.button>

            <motion.button
              onClick={() => {
                console.log('⚡ Test de performance...');
                const results = testPerformance();
                console.log('📊 Performance:', results);
              }}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <BarChart3 className="w-5 h-5" />
              <span>Performance</span>
            </motion.button>

            <motion.button
              onClick={() => {
                console.log('🔒 Test de sécurité...');
                const results = testSecurity();
                console.log('📊 Sécurité:', results);
              }}
              className="bg-gradient-to-r from-red-500 to-pink-600 text-white py-3 px-6 rounded-lg font-medium hover:from-red-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Eye className="w-5 h-5" />
              <span>Sécurité</span>
            </motion.button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Instructions de test</h3>
            <div className="text-sm text-gray-600 space-y-2">
              <p>• <strong>Ouvrez la console du navigateur</strong> (F12) pour voir les résultats des tests</p>
              <p>• <strong>Cliquez sur les boutons de test</strong> pour lancer les vérifications automatiques</p>
              <p>• <strong>Testez manuellement</strong> les fonctionnalités avec les composants ci-dessus</p>
              <p>• <strong>Vérifiez l'accessibilité</strong> en naviguant au clavier (Tab, Shift+Tab, Entrée)</p>
            </div>
          </div>
        </motion.div>

        {/* Modales */}
        {showPromotionsEditor && (
          <PromotionsEditor
            isOpen={showPromotionsEditor}
            onClose={() => setShowPromotionsEditor(false)}
            onSave={(promotions) => {
              console.log('Promotions sauvegardées:', promotions);
              setShowPromotionsEditor(false);
            }}
            promotions={testData.samplePromotions}
          />
        )}

        {showNotificationPreferences && (
          <NotificationPreferences
            isOpen={showNotificationPreferences}
            onClose={() => setShowNotificationPreferences(false)}
            onSave={(preferences) => {
              console.log('Préférences sauvegardées:', preferences);
              setShowNotificationPreferences(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default TestPage;
