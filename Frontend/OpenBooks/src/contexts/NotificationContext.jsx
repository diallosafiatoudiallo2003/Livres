import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const NotificationContext = createContext();

export { NotificationContext };

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Types de notifications
export const NOTIFICATION_TYPES = {
  NEW_BOOK: 'new_book',
  PROMOTION: 'promotion',
  MESSAGE: 'message',
  REVIEW: 'review',
  SYSTEM: 'system',
  PURCHASE: 'purchase'
};

// Données de fallback pour le mode hors ligne
const fallbackNotifications = [
  {
    id: 1,
    type: NOTIFICATION_TYPES.NEW_BOOK,
    title: 'Nouveau livre disponible',
    message: 'Le livre "Les Aventures de Tom Sawyer" est maintenant disponible',
    data: { bookId: 1, bookTitle: 'Les Aventures de Tom Sawyer' },
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 heures
    priority: 'medium'
  },
  {
    id: 2,
    type: NOTIFICATION_TYPES.PROMOTION,
    title: 'Promotion spéciale',
    message: 'Réduction de 30% sur tous les livres de science-fiction',
    data: { discount: 30, category: 'Science-Fiction' },
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 heures
    priority: 'high'
  },
  {
    id: 3,
    type: NOTIFICATION_TYPES.REVIEW,
    title: 'Nouvel avis reçu',
    message: 'Votre livre "Le Petit Prince" a reçu un nouvel avis 5 étoiles',
    data: { bookId: 1, bookTitle: 'Le Petit Prince', rating: 5 },
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 jour
    priority: 'low'
  }
];

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Charger les notifications au montage
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Calculer le nombre de notifications non lues
  useEffect(() => {
    const count = notifications.filter(notification => !notification.isRead).length;
    setUnreadCount(count);
  }, [notifications]);

  // Récupérer les notifications
  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/notifications');
      setNotifications(response.data.notifications || []);
      return response.data.notifications;
    } catch (error) {
      console.error('Erreur lors du chargement des notifications:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des notifications de fallback');
        setNotifications(fallbackNotifications);
        return fallbackNotifications;
      } else {
        toast.error('Erreur lors du chargement des notifications');
      }
    } finally {
      setLoading(false);
    }
  };

  // Marquer une notification comme lue
  const markAsRead = async (notificationId) => {
    try {
      await axios.patch(`/notifications/${notificationId}/read`);
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la notification:', error);
      // Mise à jour locale en cas d'erreur
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, isRead: true }
            : notification
        )
      );
    }
  };

  // Marquer toutes les notifications comme lues
  const markAllAsRead = async () => {
    try {
      await axios.patch('/notifications/mark-all-read');
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, isRead: true }))
      );
    } catch (error) {
      console.error('Erreur lors de la mise à jour des notifications:', error);
      // Mise à jour locale en cas d'erreur
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, isRead: true }))
      );
    }
  };

  // Supprimer une notification
  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(`/notifications/${notificationId}`);
      setNotifications(prev => 
        prev.filter(notification => notification.id !== notificationId)
      );
    } catch (error) {
      console.error('Erreur lors de la suppression de la notification:', error);
      // Suppression locale en cas d'erreur
      setNotifications(prev => 
        prev.filter(notification => notification.id !== notificationId)
      );
    }
  };

  // Ajouter une nouvelle notification (pour les tests ou notifications locales)
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      isRead: false,
      createdAt: new Date()
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Obtenir les notifications par type
  const getNotificationsByType = (type) => {
    return notifications.filter(notification => notification.type === type);
  };

  // Obtenir les notifications non lues
  const getUnreadNotifications = () => {
    return notifications.filter(notification => !notification.isRead);
  };

  // Obtenir les notifications récentes (dernières 24h)
  const getRecentNotifications = () => {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return notifications.filter(notification => 
      new Date(notification.createdAt) > oneDayAgo
    );
  };

  // Formater la date relative
  const formatRelativeTime = (date) => {
    const now = new Date();
    const notificationDate = new Date(date);
    const diffInSeconds = Math.floor((now - notificationDate) / 1000);

    if (diffInSeconds < 60) {
      return 'À l\'instant';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `Il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    } else {
      const days = Math.floor(diffInSeconds / 86400);
      return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
    }
  };

  // Obtenir l'icône selon le type de notification
  const getNotificationIcon = (type) => {
    switch (type) {
      case NOTIFICATION_TYPES.NEW_BOOK:
        return '📚';
      case NOTIFICATION_TYPES.PROMOTION:
        return '🎉';
      case NOTIFICATION_TYPES.MESSAGE:
        return '💬';
      case NOTIFICATION_TYPES.REVIEW:
        return '⭐';
      case NOTIFICATION_TYPES.SYSTEM:
        return '⚙️';
      case NOTIFICATION_TYPES.PURCHASE:
        return '🛒';
      default:
        return '🔔';
    }
  };

  // Obtenir la couleur selon le type de notification
  const getNotificationColor = (type) => {
    switch (type) {
      case NOTIFICATION_TYPES.NEW_BOOK:
        return 'text-blue-600 bg-blue-100';
      case NOTIFICATION_TYPES.PROMOTION:
        return 'text-orange-600 bg-orange-100';
      case NOTIFICATION_TYPES.MESSAGE:
        return 'text-green-600 bg-green-100';
      case NOTIFICATION_TYPES.REVIEW:
        return 'text-yellow-600 bg-yellow-100';
      case NOTIFICATION_TYPES.SYSTEM:
        return 'text-gray-600 bg-gray-100';
      case NOTIFICATION_TYPES.PURCHASE:
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const value = {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    addNotification,
    getNotificationsByType,
    getUnreadNotifications,
    getRecentNotifications,
    formatRelativeTime,
    getNotificationIcon,
    getNotificationColor,
    NOTIFICATION_TYPES
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
