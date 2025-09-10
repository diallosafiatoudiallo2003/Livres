import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Share2, 
  Facebook, 
  Twitter, 
  MessageCircle, 
  Link as LinkIcon,
  Copy,
  Check
} from 'lucide-react';
import toast from 'react-hot-toast';

const ShareButton = ({ 
  book, 
  variant = 'default', 
  size = 'default',
  showText = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Erreur lors du partage:', error);
        }
      }
    } else {
      // Fallback : ouvrir le menu de partage
      setIsOpen(true);
    }
  };

  // Styles selon la variante
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary-600 hover:bg-primary-700 text-white';
      case 'secondary':
        return 'bg-gray-100 hover:bg-gray-200 text-gray-700';
      case 'outline':
        return 'border border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50';
      case 'ghost':
        return 'hover:bg-gray-100 text-gray-600';
      default:
        return 'bg-white/95 backdrop-blur-md text-gray-900 hover:bg-gray-100 shadow-lg';
    }
  };

  // Styles selon la taille
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'p-2 text-sm';
      case 'lg':
        return 'p-4 text-lg';
      default:
        return 'p-3';
    }
  };

  const buttonClass = `inline-flex items-center justify-center rounded-xl transition-all duration-200 ${getVariantStyles()} ${getSizeStyles()} ${className}`;

  return (
    <div className="relative">
      {/* Bouton principal */}
      <motion.button
        onClick={shareNative}
        className={buttonClass}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Partager ce livre"
      >
        <Share2 className={`${size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} ${showText ? 'mr-2' : ''}`} />
        {showText && <span>Partager</span>}
      </motion.button>

      {/* Menu de partage */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50"
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 min-w-[280px]">
                {/* En-tête */}
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-gray-900 text-sm">Partager ce livre</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{shareTitle}</p>
                </div>

                {/* Boutons de partage */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { 
                      platform: 'facebook', 
                      icon: Facebook, 
                      label: 'Facebook', 
                      color: 'text-blue-600 hover:bg-blue-50' 
                    },
                    { 
                      platform: 'twitter', 
                      icon: Twitter, 
                      label: 'Twitter', 
                      color: 'text-blue-400 hover:bg-blue-50' 
                    },
                    { 
                      platform: 'whatsapp', 
                      icon: MessageCircle, 
                      label: 'WhatsApp', 
                      color: 'text-green-600 hover:bg-green-50' 
                    },
                    { 
                      platform: 'telegram', 
                      icon: MessageCircle, 
                      label: 'Telegram', 
                      color: 'text-blue-500 hover:bg-blue-50' 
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
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon className="h-5 w-5 mr-2" />
                      <span className="text-sm font-medium">{label}</span>
                    </motion.a>
                  ))}
                </div>

                {/* Copier le lien */}
                <div className="border-t border-gray-200 pt-3">
                  <motion.button
                    onClick={copyToClipboard}
                    className="w-full flex items-center justify-center p-3 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-5 w-5 mr-2 text-green-600" />
                        <span className="text-sm font-medium text-green-600">Lien copié !</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-5 w-5 mr-2" />
                        <span className="text-sm font-medium">Copier le lien</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* URL du livre */}
                <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 text-center break-all">
                    {shareUrl}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShareButton;
