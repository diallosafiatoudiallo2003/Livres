import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  BellOff, 
  Clock, 
  Settings, 
  Save, 
  X,
  BookOpen,
  Gift,
  MessageCircle,
  Star,
  ShoppingCart,
  Zap,
  Shield,
  Smartphone,
  Check,
  Calendar,
  Mail,
  MessageSquare
} from 'lucide-react';
import { NOTIFICATION_TYPES } from '../../contexts/NotificationContext';

const NotificationPreferences = ({ isOpen, onClose, onSave }) => {
  const [preferences, setPreferences] = useState({
    // Types de notifications
    types: {
      [NOTIFICATION_TYPES.NEW_BOOK]: true,
      [NOTIFICATION_TYPES.PROMOTION]: true,
      [NOTIFICATION_TYPES.MESSAGE]: true,
      [NOTIFICATION_TYPES.REVIEW]: true,
      [NOTIFICATION_TYPES.SYSTEM]: true,
      [NOTIFICATION_TYPES.PURCHASE]: true,
    },
    // Fréquence
    frequency: 'immediate', // immediate, daily, weekly
    // Canaux
    channels: {
      inApp: true,
      email: true,
      push: false,
      sms: false,
    },
    // Heures de silence
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '08:00',
    },
    // Limites
    limits: {
      maxPerDay: 10,
      maxPerHour: 2,
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Charger les préférences depuis localStorage
    const savedPreferences = localStorage.getItem('openbooks_notification_preferences');
    if (savedPreferences) {
      try {
        const parsed = JSON.parse(savedPreferences);
        setPreferences(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error parsing notification preferences:', error);
      }
    }
  }, []);

  const handleTypeToggle = (type) => {
    setPreferences(prev => ({
      ...prev,
      types: {
        ...prev.types,
        [type]: !prev.types[type]
      }
    }));
  };

  const handleChannelToggle = (channel) => {
    setPreferences(prev => ({
      ...prev,
      channels: {
        ...prev.channels,
        [channel]: !prev.channels[channel]
      }
    }));
  };

  const handleQuietHoursToggle = () => {
    setPreferences(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        enabled: !prev.quietHours.enabled
      }
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Sauvegarder dans localStorage
      localStorage.setItem('openbooks_notification_preferences', JSON.stringify(preferences));
      
      // Appeler la fonction de sauvegarde parent si fournie
      if (onSave) {
        await onSave(preferences);
      }
      
      // Simuler un délai pour l'UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      onClose();
    } catch (error) {
      console.error('Error saving preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case NOTIFICATION_TYPES.NEW_BOOK:
        return <BookOpen className="h-5 w-5" />;
      case NOTIFICATION_TYPES.PROMOTION:
        return <Gift className="h-5 w-5" />;
      case NOTIFICATION_TYPES.MESSAGE:
        return <MessageCircle className="h-5 w-5" />;
      case NOTIFICATION_TYPES.REVIEW:
        return <Star className="h-5 w-5" />;
      case NOTIFICATION_TYPES.SYSTEM:
        return <Shield className="h-5 w-5" />;
      case NOTIFICATION_TYPES.PURCHASE:
        return <ShoppingCart className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case NOTIFICATION_TYPES.NEW_BOOK:
        return 'Nouveaux livres';
      case NOTIFICATION_TYPES.PROMOTION:
        return 'Promotions';
      case NOTIFICATION_TYPES.MESSAGE:
        return 'Messages';
      case NOTIFICATION_TYPES.REVIEW:
        return 'Avis';
      case NOTIFICATION_TYPES.SYSTEM:
        return 'Système';
      case NOTIFICATION_TYPES.PURCHASE:
        return 'Achats';
      default:
        return 'Autres';
    }
  };

  const getTypeDescription = (type) => {
    switch (type) {
      case NOTIFICATION_TYPES.NEW_BOOK:
        return 'Quand de nouveaux livres de vos auteurs préférés sont disponibles';
      case NOTIFICATION_TYPES.PROMOTION:
        return 'Offres spéciales et réductions sur les livres';
      case NOTIFICATION_TYPES.MESSAGE:
        return 'Messages des auteurs et de la communauté';
      case NOTIFICATION_TYPES.REVIEW:
        return 'Quand quelqu\'un commente vos avis';
      case NOTIFICATION_TYPES.SYSTEM:
        return 'Mises à jour importantes et maintenance';
      case NOTIFICATION_TYPES.PURCHASE:
        return 'Confirmations et suivi de vos achats';
      default:
        return 'Autres notifications';
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* En-tête */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Settings className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Préférences de notifications</h2>
                  <p className="text-blue-100">Personnalisez vos notifications selon vos préférences</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Contenu */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="space-y-8">
              {/* Types de notifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-blue-600" />
                  <span>Types de notifications</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(preferences.types).map(([type, enabled]) => (
                    <motion.div
                      key={type}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        enabled 
                          ? 'border-blue-200 bg-blue-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}
                      onClick={() => handleTypeToggle(type)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          enabled ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                        }`}>
                          {getTypeIcon(type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{getTypeLabel(type)}</h4>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              enabled ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                            }`}>
                              {enabled && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{getTypeDescription(type)}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Fréquence */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span>Fréquence des notifications</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: 'immediate', label: 'Immédiat', description: 'Recevez les notifications dès qu\'elles arrivent', icon: Zap },
                    { value: 'daily', label: 'Quotidien', description: 'Résumé quotidien à 9h00', icon: Clock },
                    { value: 'weekly', label: 'Hebdomadaire', description: 'Résumé hebdomadaire le lundi', icon: Calendar }
                  ].map((option) => (
                    <motion.div
                      key={option.value}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        preferences.frequency === option.value
                          ? 'border-green-200 bg-green-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                      onClick={() => setPreferences(prev => ({ ...prev, frequency: option.value }))}
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`p-2 rounded-lg ${
                          preferences.frequency === option.value
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          <option.icon className="h-5 w-5" />
                        </div>
                        <h4 className="font-medium text-gray-900">{option.label}</h4>
                      </div>
                      <p className="text-sm text-gray-600">{option.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Canaux */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Smartphone className="h-5 w-5 text-purple-600" />
                  <span>Canaux de notification</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'inApp', label: 'Dans l\'application', description: 'Notifications dans l\'interface OpenBooks', icon: Bell },
                    { key: 'email', label: 'Email', description: 'Notifications par email', icon: Mail },
                    { key: 'push', label: 'Push mobile', description: 'Notifications push sur mobile', icon: Smartphone },
                    { key: 'sms', label: 'SMS', description: 'Notifications par SMS (optionnel)', icon: MessageSquare }
                  ].map((channel) => (
                    <motion.div
                      key={channel.key}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        preferences.channels[channel.key]
                          ? 'border-purple-200 bg-purple-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                      onClick={() => handleChannelToggle(channel.key)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            preferences.channels[channel.key]
                              ? 'bg-purple-100 text-purple-600'
                              : 'bg-gray-100 text-gray-400'
                          }`}>
                            <channel.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{channel.label}</h4>
                            <p className="text-sm text-gray-600">{channel.description}</p>
                          </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          preferences.channels[channel.key]
                            ? 'border-purple-500 bg-purple-500'
                            : 'border-gray-300'
                        }`}>
                          {preferences.channels[channel.key] && <Check className="h-3 w-3 text-white" />}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Heures de silence */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <BellOff className="h-5 w-5 text-orange-600" />
                  <span>Heures de silence</span>
                </h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900">Activer les heures de silence</h4>
                      <p className="text-sm text-gray-600">Ne pas déranger pendant certaines heures</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={preferences.quietHours.enabled}
                        onChange={handleQuietHoursToggle}
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-orange-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                    </label>
                  </div>
                  
                  {preferences.quietHours.enabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Début</label>
                        <input
                          type="time"
                          value={preferences.quietHours.start}
                          onChange={(e) => setPreferences(prev => ({
                            ...prev,
                            quietHours: { ...prev.quietHours, start: e.target.value }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Fin</label>
                        <input
                          type="time"
                          value={preferences.quietHours.end}
                          onChange={(e) => setPreferences(prev => ({
                            ...prev,
                            quietHours: { ...prev.quietHours, end: e.target.value }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Limites */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  <span>Limites de notifications</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum par jour
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={preferences.limits.maxPerDay}
                      onChange={(e) => setPreferences(prev => ({
                        ...prev,
                        limits: { ...prev.limits, maxPerDay: parseInt(e.target.value) }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum par heure
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={preferences.limits.maxPerHour}
                      onChange={(e) => setPreferences(prev => ({
                        ...prev,
                        limits: { ...prev.limits, maxPerHour: parseInt(e.target.value) }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <motion.button
              onClick={handleSave}
              disabled={isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Sauvegarde...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Sauvegarder</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default NotificationPreferences;
