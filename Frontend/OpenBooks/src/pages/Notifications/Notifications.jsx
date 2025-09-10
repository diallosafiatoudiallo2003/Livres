import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Filter, 
  Search, 
  Check, 
  Trash2, 
  Settings,
  BookOpen,
  Gift,
  MessageCircle,
  Star,
  ShoppingCart,
  Cog
} from 'lucide-react';
import { useNotifications, NOTIFICATION_TYPES } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import NotificationPreferences from '../../components/Notifications/NotificationPreferences';

const Notifications = () => {
  const { 
    notifications, 
    unreadCount, 
    loading, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification,
    formatRelativeTime,
    getNotificationIcon,
    getNotificationColor
  } = useNotifications();
  const { isAuthenticated } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [showPreferences, setShowPreferences] = useState(false);

  // Filtrer les notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || notification.type === filterType;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'read' && notification.isRead) ||
                         (filterStatus === 'unread' && !notification.isRead);
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Gérer la sélection multiple
  const handleSelectNotification = (notificationId) => {
    setSelectedNotifications(prev => 
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const handleSelectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  const handleBulkMarkAsRead = () => {
    selectedNotifications.forEach(id => markAsRead(id));
    setSelectedNotifications([]);
  };

  const handleBulkDelete = () => {
    selectedNotifications.forEach(id => deleteNotification(id));
    setSelectedNotifications([]);
  };

  // Obtenir le nom du type de notification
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-primary-100 p-3 rounded-full">
              <Bell className="h-8 w-8 text-primary-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
              <p className="text-gray-600">
                {notifications.length} notification(s) • {unreadCount} non lue(s)
              </p>
            </div>
          </div>

          {/* Actions rapides */}
          <div className="flex flex-wrap gap-3 mb-6">
            <motion.button
              onClick={() => setShowPreferences(true)}
              className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Settings className="h-4 w-4" />
              <span>Préférences</span>
            </motion.button>
            
            {unreadCount > 0 && (
              <motion.button
                onClick={markAllAsRead}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Check className="h-4 w-4" />
                <span>Marquer tout comme lu</span>
              </motion.button>
            )}
            
            {selectedNotifications.length > 0 && (
              <>
                <motion.button
                  onClick={handleBulkMarkAsRead}
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Check className="h-4 w-4" />
                  <span>Marquer sélectionnées comme lues</span>
                </motion.button>
                
                <motion.button
                  onClick={handleBulkDelete}
                  className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Supprimer sélectionnées</span>
                </motion.button>
              </>
            )}
          </div>
        </motion.div>

        {/* Filtres et recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Recherche */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher dans les notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filtre par type */}
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les types</option>
                <option value={NOTIFICATION_TYPES.NEW_BOOK}>Nouveaux livres</option>
                <option value={NOTIFICATION_TYPES.PROMOTION}>Promotions</option>
                <option value={NOTIFICATION_TYPES.MESSAGE}>Messages</option>
                <option value={NOTIFICATION_TYPES.REVIEW}>Avis</option>
                <option value={NOTIFICATION_TYPES.SYSTEM}>Système</option>
                <option value={NOTIFICATION_TYPES.PURCHASE}>Achats</option>
              </select>
            </div>

            {/* Filtre par statut */}
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="unread">Non lues</option>
                <option value="read">Lues</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Liste des notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {filteredNotifications.length > 0 ? (
            <div className="space-y-4">
              {/* En-tête de sélection */}
              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
                <input
                  type="checkbox"
                  checked={selectedNotifications.length === filteredNotifications.length && filteredNotifications.length > 0}
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-600">
                  {selectedNotifications.length > 0 
                    ? `${selectedNotifications.length} sélectionnée(s)`
                    : 'Sélectionner tout'
                  }
                </span>
              </div>

              {/* Notifications */}
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow ${
                    !notification.isRead ? 'border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Checkbox de sélection */}
                    <input
                      type="checkbox"
                      checked={selectedNotifications.includes(notification.id)}
                      onChange={() => handleSelectNotification(notification.id)}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />

                    {/* Icône de notification */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    {/* Contenu */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className={`text-lg font-semibold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                              {notification.title}
                            </h3>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                              {getTypeLabel(notification.type)}
                            </span>
                            {!notification.isRead && (
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            )}
                          </div>
                          
                          <p className="text-gray-600 mb-3 leading-relaxed">
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                              {formatRelativeTime(notification.createdAt)}
                            </p>
                            
                            <div className="flex items-center space-x-2">
                              {!notification.isRead && (
                                <motion.button
                                  onClick={() => markAsRead(notification.id)}
                                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  Marquer comme lu
                                </motion.button>
                              )}
                              
                              <motion.button
                                onClick={() => deleteNotification(notification.id)}
                                className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Supprimer
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchQuery || filterType !== 'all' || filterStatus !== 'all' 
                  ? 'Aucune notification trouvée'
                  : 'Aucune notification'
                }
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || filterType !== 'all' || filterStatus !== 'all'
                  ? 'Essayez de modifier vos critères de recherche.'
                  : 'Vous n\'avez pas encore de notifications.'
                }
              </p>
              {(searchQuery || filterType !== 'all' || filterStatus !== 'all') && (
                <motion.button
                  onClick={() => {
                    setSearchQuery('');
                    setFilterType('all');
                    setFilterStatus('all');
                  }}
                  className="btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Effacer les filtres
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Modal des préférences */}
      <NotificationPreferences
        isOpen={showPreferences}
        onClose={() => setShowPreferences(false)}
        onSave={(preferences) => {
          console.log('Préférences sauvegardées:', preferences);
          // Ici vous pourriez envoyer les préférences au backend
        }}
      />
    </div>
  );
};

export default Notifications;
