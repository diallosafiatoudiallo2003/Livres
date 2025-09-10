import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Facebook, 
  Twitter, 
  MessageCircle, 
  Copy,
  Check,
  Link as LinkIcon,
  Share2
} from 'lucide-react';
import toast from 'react-hot-toast';

const ShareModal = ({ isOpen, onClose, book }) => {
  const [copied, setCopied] = useState(false);

  if (!book) return null;

  // Générer l'URL de partage
  const shareUrl = `${window.location.origin}/books/${book._id || book.id}`;
  const shareTitle = `Découvrez "${book.title}" par ${book.author}`;
  const shareDescription = book.description || `Un livre passionnant de ${book.author}`;
  const shareImage = book.coverImage || '/placeholder-book.jpg';

  // URLs de partage pour chaque plateforme
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareTitle)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}&hashtags=OpenBooks,Livres`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareTitle} - ${shareUrl}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
  };

  // Fonction pour copier le lien
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Lien copié dans le presse-papiers !');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Erreur lors de la copie:', error);
      toast.error('Erreur lors de la copie du lien');
    }
  };

  // Fonction pour partager via l'API Web Share (mobile)
  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareDescription,
          url: shareUrl
        });
        onClose();
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Erreur lors du partage:', error);
        }
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 rounded-full">
                  <Share2 className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Partager ce livre</h2>
                  <p className="text-sm text-gray-500">Faites découvrir ce livre à vos amis</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>

            {/* Contenu */}
            <div className="p-6">
              {/* Informations du livre */}
              <div className="flex items-start space-x-4 mb-6">
                <img
                  src={shareImage}
                  alt={book.title}
                  className="w-16 h-20 object-cover rounded-lg shadow-sm"
                  onError={(e) => {
                    e.target.src = '/placeholder-book.jpg';
                  }}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                    {book.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">par {book.author}</p>
                  {book.description && (
                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                      {book.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Boutons de partage */}
              <div className="space-y-3 mb-6">
                <h4 className="font-medium text-gray-900 text-sm">Partager sur :</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { 
                      platform: 'facebook', 
                      icon: Facebook, 
                      label: 'Facebook', 
                      color: 'bg-blue-600 hover:bg-blue-700 text-white' 
                    },
                    { 
                      platform: 'twitter', 
                      icon: Twitter, 
                      label: 'Twitter', 
                      color: 'bg-blue-400 hover:bg-blue-500 text-white' 
                    },
                    { 
                      platform: 'whatsapp', 
                      icon: MessageCircle, 
                      label: 'WhatsApp', 
                      color: 'bg-green-600 hover:bg-green-700 text-white' 
                    },
                    { 
                      platform: 'telegram', 
                      icon: MessageCircle, 
                      label: 'Telegram', 
                      color: 'bg-blue-500 hover:bg-blue-600 text-white' 
                    }
                  ].map(({ platform, icon: Icon, label, color }) => (
                    <motion.a
                      key={platform}
                      href={shareLinks[platform]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center p-3 rounded-xl transition-colors ${color}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                    >
                      <Icon className="h-5 w-5 mr-2" />
                      <span className="text-sm font-medium">{label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Partage natif (mobile) */}
              {navigator.share && (
                <div className="mb-6">
                  <motion.button
                    onClick={shareNative}
                    className="w-full flex items-center justify-center p-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Share2 className="h-5 w-5 mr-2" />
                    <span className="text-sm font-medium">Partager via l'appareil</span>
                  </motion.button>
                </div>
              )}

              {/* Copier le lien */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900 text-sm">Ou copier le lien :</h4>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-600 break-all">
                      {shareUrl}
                    </p>
                  </div>
                  <motion.button
                    onClick={copyToClipboard}
                    className={`p-3 rounded-xl transition-colors ${
                      copied 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {copied ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <Copy className="h-5 w-5" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Pied de page */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Partagez vos lectures préférées avec vos amis et famille
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShareModal;
