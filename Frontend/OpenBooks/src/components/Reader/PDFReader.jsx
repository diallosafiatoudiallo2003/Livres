import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Loader2, 
  AlertCircle,
  Download,
  Share2,
  BookOpen,
  Eye,
  EyeOff,
  Shield,
  AlertTriangle,
  Camera,
  Printer
} from 'lucide-react';
import { useReader } from '../../contexts/ReaderContext';
import toast from 'react-hot-toast';

const PDFReader = () => {
  const {
    currentBook,
    currentPage,
    totalPages,
    zoom,
    isLoading,
    isFullscreen,
    getAnnotationsForPage,
    addAnnotation
  } = useReader();

  const [pdfUrl, setPdfUrl] = useState(null);
  const [isLoadingPdf, setIsLoadingPdf] = useState(false);
  const [error, setError] = useState(null);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [showSecurityWarning, setShowSecurityWarning] = useState(false);
  const [securityAttempts, setSecurityAttempts] = useState(0);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Simuler le chargement du PDF
  useEffect(() => {
    if (currentBook) {
      setIsLoadingPdf(true);
      setError(null);
      
      // Simuler l'URL du PDF (en réalité, ce serait l'URL du serveur)
      const simulatedPdfUrl = `/api/books/${currentBook.id}/pdf`;
      setPdfUrl(simulatedPdfUrl);
      
      // Simuler le temps de chargement
      setTimeout(() => {
        setIsLoadingPdf(false);
      }, 1000);
    }
  }, [currentBook]);

  // Simuler le rendu de la page PDF
  useEffect(() => {
    if (currentBook && canvasRef.current) {
      renderPage();
    }
  }, [currentBook, currentPage, zoom]);

  // Anti-piratage renforcé pour le PDF
  useEffect(() => {
    // Empêcher la capture d'écran via PrintScreen
    const preventScreenshot = (e) => {
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        setSecurityAttempts(prev => prev + 1);
        setShowSecurityWarning(true);
        toast.error('⚠️ Capture d\'écran détectée et bloquée !');
        return false;
      }
    };

    // Empêcher l'impression
    const preventPrint = () => {
      setSecurityAttempts(prev => prev + 1);
      setShowSecurityWarning(true);
      toast.error('🚫 Impression non autorisée !');
      return false;
    };

    // Empêcher la sauvegarde de page
    const preventSave = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        setSecurityAttempts(prev => prev + 1);
        setShowSecurityWarning(true);
        toast.error('💾 Sauvegarde non autorisée !');
        return false;
      }
    };

    // Empêcher l'inspection des éléments
    const preventInspect = (e) => {
      if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        setSecurityAttempts(prev => prev + 1);
        setShowSecurityWarning(true);
        toast.error('🔍 Inspection des éléments non autorisée !');
        return false;
      }
    };

    // Empêcher la capture via les outils de développement
    const preventDevTools = (e) => {
      if (e.key === 'F12' || e.key === 'I' || e.key === 'J' || e.key === 'C') {
        if (e.ctrlKey || e.metaKey || e.shiftKey) {
          e.preventDefault();
          setSecurityAttempts(prev => prev + 1);
          setShowSecurityWarning(true);
          toast.error('🛠️ Outils de développement non autorisés !');
          return false;
        }
      }
    };

    // Ajouter les écouteurs d'événements
    document.addEventListener('keydown', preventScreenshot);
    document.addEventListener('keydown', preventSave);
    document.addEventListener('keydown', preventInspect);
    document.addEventListener('keydown', preventDevTools);
    document.addEventListener('beforeprint', preventPrint);

    return () => {
      document.removeEventListener('keydown', preventScreenshot);
      document.removeEventListener('keydown', preventSave);
      document.removeEventListener('keydown', preventInspect);
      document.removeEventListener('keydown', preventDevTools);
      document.removeEventListener('beforeprint', preventPrint);
    };
  }, []);

  const renderPage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = containerRef.current;
    
    if (!container) return;

    // Dimensions du canvas basées sur le zoom
    const baseWidth = 800;
    const baseHeight = 1000;
    const scaledWidth = baseWidth * (zoom / 100);
    const scaledHeight = baseHeight * (zoom / 100);

    canvas.width = scaledWidth;
    canvas.height = scaledHeight;

    // Simuler le rendu d'une page PDF
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, scaledWidth, scaledHeight);

    // Ajouter du contenu simulé
    ctx.fillStyle = '#333333';
    ctx.font = `${16 * (zoom / 100)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(
      `Page ${currentPage} de ${totalPages}`,
      scaledWidth / 2,
      50 * (zoom / 100)
    );

    // Ajouter du texte simulé
    ctx.font = `${14 * (zoom / 100)}px Arial`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#666666';
    
    const lines = [
      `Livre: ${currentBook?.title || 'Titre du livre'}`,
      `Auteur: ${currentBook?.author || 'Nom de l\'auteur'}`,
      '',
      'Ceci est une simulation du contenu de la page.',
      'Dans une vraie implémentation, le PDF serait',
      'rendu ici avec une bibliothèque comme PDF.js.',
      '',
      'Fonctionnalités disponibles:',
      '• Navigation par pages',
      '• Zoom in/out',
      '• Marque-pages',
      '• Annotations',
      '• Mode plein écran',
      '• Sauvegarde de progression'
    ];

    lines.forEach((line, index) => {
      ctx.fillText(
        line,
        50 * (zoom / 100),
        100 * (zoom / 100) + (index * 25 * (zoom / 100))
      );
    });

    // Ajouter des annotations simulées
    if (showAnnotations) {
      const pageAnnotations = getAnnotationsForPage(currentPage);
      pageAnnotations.forEach(annotation => {
        ctx.fillStyle = annotation.color + '40'; // Transparence
        ctx.fillRect(
          annotation.x * (zoom / 100),
          annotation.y * (zoom / 100),
          200 * (zoom / 100),
          20 * (zoom / 100)
        );
        
        ctx.fillStyle = annotation.color;
        ctx.font = `${12 * (zoom / 100)}px Arial`;
        ctx.fillText(
          annotation.text,
          annotation.x * (zoom / 100),
          annotation.y * (zoom / 100) + 15 * (zoom / 100)
        );
      });
    }
  };

  const handleCanvasClick = (e) => {
    if (!currentBook) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Ajouter une annotation simulée
    const annotationText = prompt('Ajouter une annotation:');
    if (annotationText) {
      addAnnotation(currentPage, x, y, annotationText, 'highlight', '#fbbf24');
    }
  };

  const handleDownload = () => {
    if (currentBook) {
      // Simuler le téléchargement
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = `${currentBook.title}.pdf`;
      link.click();
    }
  };

  const handleShare = async () => {
    if (navigator.share && currentBook) {
      try {
        await navigator.share({
          title: currentBook.title,
          text: `Découvrez "${currentBook.title}" par ${currentBook.author}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Partage annulé');
      }
    } else {
      // Fallback: copier le lien
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papiers');
    }
  };

  if (!currentBook) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucun livre ouvert
          </h3>
          <p className="text-gray-600">
            Sélectionnez un livre pour commencer la lecture
          </p>
        </div>
      </div>
    );
  }

  if (isLoading || isLoadingPdf) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-primary-600 animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Chargement du livre
          </h3>
          <p className="text-gray-600">
            Préparation de "{currentBook.title}"...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Erreur de chargement
          </h3>
          <p className="text-gray-600 mb-4">
            Impossible de charger le livre
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`flex-1 flex flex-col bg-gray-100 ${
        isFullscreen ? 'fixed inset-0 z-20' : ''
      }`}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* En-tête du lecteur */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-200 px-4 py-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-12 bg-gray-200 rounded-lg overflow-hidden">
              {currentBook.cover ? (
                <img
                  src={currentBook.cover}
                  alt={currentBook.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FileText className="h-6 w-6 text-gray-400" />
                </div>
              )}
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 truncate">
                {currentBook.title}
              </h2>
              <p className="text-sm text-gray-600">
                par {currentBook.author}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <motion.button
              onClick={() => setShowAnnotations(!showAnnotations)}
              className={`p-2 rounded-lg transition-colors ${
                showAnnotations 
                  ? 'bg-primary-100 text-primary-600' 
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={showAnnotations ? 'Masquer les annotations' : 'Afficher les annotations'}
            >
              {showAnnotations ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
            </motion.button>

            <motion.button
              onClick={handleDownload}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Télécharger le PDF"
            >
              <Download className="h-4 w-4" />
            </motion.button>

            <motion.button
              onClick={handleShare}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Partager"
            >
              <Share2 className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Zone de lecture */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white shadow-lg rounded-lg overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="cursor-crosshair"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              display: 'block'
            }}
            onContextMenu={(e) => e.preventDefault()}
          />
        </motion.div>
      </div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-20 left-4 bg-black/80 text-white px-3 py-2 rounded-lg text-sm"
      >
        <p>💡 Cliquez sur le texte pour ajouter une annotation</p>
      </motion.div>

      {/* Overlay d'avertissement de sécurité */}
      <AnimatePresence>
        {showSecurityWarning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowSecurityWarning(false)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <Shield className="h-8 w-8 text-red-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-red-800 mb-3">
                ⚠️ Tentative de violation détectée !
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-center space-x-2 text-red-700">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Action non autorisée détectée</span>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-red-700">
                  <Camera className="h-5 w-5" />
                  <span>Capture d'écran / Impression bloquée</span>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-red-700">
                  <Printer className="h-5 w-5" />
                  <span>Protection anti-piratage activée</span>
                </div>
              </div>

              <div className="bg-red-100 rounded-lg p-4 mb-6">
                <p className="text-sm text-red-800">
                  <strong>Attention :</strong> Toute tentative de copie, capture ou impression 
                  du contenu protégé est strictement interdite et peut entraîner la suspension 
                  de votre compte.
                </p>
              </div>

              <div className="text-sm text-red-600 mb-4">
                Tentatives détectées : <strong>{securityAttempts}</strong>
              </div>

              <button
                onClick={() => setShowSecurityWarning(false)}
                className="w-full bg-red-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                J'ai compris
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PDFReader;
