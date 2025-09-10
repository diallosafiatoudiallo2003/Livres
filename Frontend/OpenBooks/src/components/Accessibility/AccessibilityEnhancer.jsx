import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SkipForward, ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

const AccessibilityEnhancer = () => {
  const [showSkipLinks, setShowSkipLinks] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const mainContentRef = useRef(null);

  useEffect(() => {
    // Détecter les préférences d'accessibilité du système
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)');

    setIsReducedMotion(prefersReducedMotion.matches);
    setIsHighContrast(prefersHighContrast.matches);

    // Écouter les changements de préférences
    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    const handleContrastChange = (e) => setIsHighContrast(e.matches);

    prefersReducedMotion.addEventListener('change', handleMotionChange);
    prefersHighContrast.addEventListener('change', handleContrastChange);

    // Appliquer les styles d'accessibilité
    applyAccessibilityStyles();

    return () => {
      prefersReducedMotion.removeEventListener('change', handleMotionChange);
      prefersHighContrast.removeEventListener('change', handleContrastChange);
    };
  }, [isHighContrast, isReducedMotion]);

  const applyAccessibilityStyles = () => {
    const root = document.documentElement;
    
    if (isHighContrast) {
      root.style.setProperty('--focus-ring', '3px solid #000000');
      root.style.setProperty('--focus-ring-offset', '2px');
    } else {
      root.style.setProperty('--focus-ring', '2px solid #3b82f6');
      root.style.setProperty('--focus-ring-offset', '2px');
    }

    if (isReducedMotion) {
      root.style.setProperty('--transition-duration', '0.01s');
    } else {
      root.style.setProperty('--transition-duration', '0.2s');
    }
  };

  const handleSkipToContent = () => {
    if (mainContentRef.current) {
      mainContentRef.current.focus();
      mainContentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSkipToNavigation = () => {
    const nav = document.querySelector('nav');
    if (nav) {
      nav.focus();
      nav.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSkipToFooter = () => {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.focus();
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleHighContrast = () => {
    setIsHighContrast(!isHighContrast);
    document.body.classList.toggle('high-contrast');
  };

  const toggleReducedMotion = () => {
    setIsReducedMotion(!isReducedMotion);
    document.body.classList.toggle('reduced-motion');
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Ici vous pourriez implémenter la logique pour couper le son
    // des vidéos ou autres éléments audio
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: isReducedMotion ? 'auto' : 'smooth'
    });
  };

  // Gestionnaire de focus pour améliorer la navigation au clavier
  useEffect(() => {
    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    };

    const handleMouseDown = () => {
      document.body.classList.remove('keyboard-navigation');
    };

    document.addEventListener('keydown', handleTabKey);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      document.removeEventListener('keydown', handleTabKey);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  return (
    <>
      {/* Liens de saut d'accessibilité */}
      <div className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50">
        <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg space-y-2">
          <h2 className="text-lg font-bold mb-3">Navigation rapide</h2>
          <button
            onClick={handleSkipToContent}
            className="block w-full text-left px-3 py-2 hover:bg-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-white"
          >
            <SkipForward className="inline h-4 w-4 mr-2" />
            Aller au contenu principal
          </button>
          <button
            onClick={handleSkipToNavigation}
            className="block w-full text-left px-3 py-2 hover:bg-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-white"
          >
            <SkipForward className="inline h-4 w-4 mr-2" />
            Aller à la navigation
          </button>
          <button
            onClick={handleSkipToFooter}
            className="block w-full text-left px-3 py-2 hover:bg-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-white"
          >
            <SkipForward className="inline h-4 w-4 mr-2" />
            Aller au pied de page
          </button>
        </div>
      </div>

      {/* Contrôles d'accessibilité flottants */}
      <div className="fixed bottom-4 right-4 z-40 space-y-2">
        {/* Bouton de retour en haut */}
        <motion.button
          onClick={scrollToTop}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Retour en haut de la page"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>

        {/* Bouton de contraste élevé */}
        <motion.button
          onClick={toggleHighContrast}
          className={`p-3 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 ${
            isHighContrast 
              ? 'bg-yellow-600 text-white hover:bg-yellow-700' 
              : 'bg-gray-600 text-white hover:bg-gray-700'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={`${isHighContrast ? 'Désactiver' : 'Activer'} le contraste élevé`}
        >
          <div className="w-5 h-5 border-2 border-current rounded-sm relative">
            <div className="absolute inset-1 bg-current rounded-sm"></div>
          </div>
        </motion.button>

        {/* Bouton de mouvement réduit */}
        <motion.button
          onClick={toggleReducedMotion}
          className={`p-3 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 ${
            isReducedMotion 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : 'bg-gray-600 text-white hover:bg-gray-700'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={`${isReducedMotion ? 'Désactiver' : 'Activer'} la réduction de mouvement`}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-current rounded-full animate-pulse"></div>
          </div>
        </motion.button>

        {/* Bouton de son */}
        <motion.button
          onClick={toggleMute}
          className={`p-3 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 ${
            isMuted 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'bg-gray-600 text-white hover:bg-gray-700'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={`${isMuted ? 'Réactiver' : 'Couper'} le son`}
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Styles CSS globaux pour l'accessibilité */}
      <style>{`
        /* Focus visible pour la navigation au clavier */
        .keyboard-navigation *:focus {
          outline: var(--focus-ring) !important;
          outline-offset: var(--focus-ring-offset) !important;
        }

        /* Contraste élevé */
        .high-contrast {
          --text-color: #000000 !important;
          --bg-color: #ffffff !important;
          --border-color: #000000 !important;
        }

        .high-contrast * {
          color: var(--text-color) !important;
          background-color: var(--bg-color) !important;
          border-color: var(--border-color) !important;
        }

        /* Mouvement réduit */
        .reduced-motion *,
        .reduced-motion *::before,
        .reduced-motion *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }

        /* Amélioration des focus rings */
        button:focus,
        input:focus,
        select:focus,
        textarea:focus,
        a:focus,
        [tabindex]:focus {
          outline: var(--focus-ring) !important;
          outline-offset: var(--focus-ring-offset) !important;
        }

        /* Amélioration de la lisibilité */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .sr-only:focus {
          position: static;
          width: auto;
          height: auto;
          padding: inherit;
          margin: inherit;
          overflow: visible;
          clip: auto;
          white-space: normal;
        }

        /* Amélioration des contrastes pour les liens */
        a {
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        a:hover {
          text-decoration-thickness: 2px;
        }

        /* Amélioration des boutons */
        button {
          min-height: 44px;
          min-width: 44px;
        }

        /* Amélioration des inputs */
        input, select, textarea {
          min-height: 44px;
        }

        /* Amélioration des tableaux */
        table {
          border-collapse: collapse;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }

        th {
          background-color: #f2f2f2;
          font-weight: bold;
        }

        /* Amélioration des listes */
        ul, ol {
          padding-left: 2em;
        }

        li {
          margin-bottom: 0.5em;
        }

        /* Amélioration des images */
        img {
          max-width: 100%;
          height: auto;
        }

        /* Amélioration des formulaires */
        fieldset {
          border: 2px solid #ddd;
          padding: 1em;
          margin: 1em 0;
        }

        legend {
          padding: 0 0.5em;
          font-weight: bold;
        }

        /* Amélioration des erreurs */
        .error {
          color: #d32f2f;
          font-weight: bold;
        }

        .error::before {
          content: "⚠ ";
        }

        /* Amélioration des succès */
        .success {
          color: #388e3c;
          font-weight: bold;
        }

        .success::before {
          content: "✓ ";
        }

        /* Amélioration des avertissements */
        .warning {
          color: #f57c00;
          font-weight: bold;
        }

        .warning::before {
          content: "⚠ ";
        }

        /* Amélioration de la navigation */
        nav ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        nav li {
          margin: 0;
        }

        nav a {
          display: block;
          padding: 0.5em 1em;
          text-decoration: none;
        }

        nav a:hover,
        nav a:focus {
          background-color: #f5f5f5;
        }

        /* Amélioration des modales */
        .modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 1000;
        }

        .modal:focus {
          outline: none;
        }

        .modal-content {
          background-color: white;
          margin: 10% auto;
          padding: 20px;
          border-radius: 8px;
          max-width: 500px;
          position: relative;
        }

        /* Amélioration des tooltips */
        .tooltip {
          position: relative;
          display: inline-block;
        }

        .tooltip .tooltiptext {
          visibility: hidden;
          width: 120px;
          background-color: #555;
          color: #fff;
          text-align: center;
          border-radius: 6px;
          padding: 5px;
          position: absolute;
          z-index: 1;
          bottom: 125%;
          left: 50%;
          margin-left: -60px;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .tooltip:hover .tooltiptext,
        .tooltip:focus .tooltiptext {
          visibility: visible;
          opacity: 1;
        }

        /* Amélioration des accordéons */
        .accordion {
          border: 1px solid #ddd;
          margin: 1em 0;
        }

        .accordion-header {
          background-color: #f9f9f9;
          padding: 1em;
          cursor: pointer;
          border-bottom: 1px solid #ddd;
        }

        .accordion-header:hover,
        .accordion-header:focus {
          background-color: #f0f0f0;
        }

        .accordion-content {
          padding: 1em;
          border-bottom: 1px solid #ddd;
        }

        /* Amélioration des onglets */
        .tabs {
          border-bottom: 1px solid #ddd;
        }

        .tab-button {
          background: none;
          border: none;
          padding: 1em;
          cursor: pointer;
          border-bottom: 2px solid transparent;
        }

        .tab-button:hover,
        .tab-button:focus {
          border-bottom-color: #007bff;
        }

        .tab-button.active {
          border-bottom-color: #007bff;
          font-weight: bold;
        }

        .tab-content {
          padding: 1em;
        }

        /* Amélioration des notifications */
        .notification {
          padding: 1em;
          margin: 1em 0;
          border-radius: 4px;
          border-left: 4px solid;
        }

        .notification.info {
          background-color: #e3f2fd;
          border-left-color: #2196f3;
          color: #0d47a1;
        }

        .notification.success {
          background-color: #e8f5e8;
          border-left-color: #4caf50;
          color: #1b5e20;
        }

        .notification.warning {
          background-color: #fff3e0;
          border-left-color: #ff9800;
          color: #e65100;
        }

        .notification.error {
          background-color: #ffebee;
          border-left-color: #f44336;
          color: #b71c1c;
        }

        /* Amélioration des boutons d'action */
        .btn-primary {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 0.75em 1.5em;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1em;
        }

        .btn-primary:hover,
        .btn-primary:focus {
          background-color: #0056b3;
          outline: 2px solid #0056b3;
          outline-offset: 2px;
        }

        .btn-secondary {
          background-color: #6c757d;
          color: white;
          border: none;
          padding: 0.75em 1.5em;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1em;
        }

        .btn-secondary:hover,
        .btn-secondary:focus {
          background-color: #545b62;
          outline: 2px solid #545b62;
          outline-offset: 2px;
        }

        /* Amélioration des cartes */
        .card {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 1em;
          margin: 1em 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .card:hover {
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .card-header {
          font-weight: bold;
          margin-bottom: 0.5em;
          padding-bottom: 0.5em;
          border-bottom: 1px solid #eee;
        }

        .card-content {
          line-height: 1.6;
        }

        /* Amélioration des grilles */
        .grid {
          display: grid;
          gap: 1em;
        }

        .grid-2 {
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        }

        .grid-3 {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }

        .grid-4 {
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        }

        /* Responsive design amélioré */
        @media (max-width: 768px) {
          .grid-2,
          .grid-3,
          .grid-4 {
            grid-template-columns: 1fr;
          }

          button {
            min-height: 48px;
            min-width: 48px;
          }

          input, select, textarea {
            min-height: 48px;
          }
        }

        /* Amélioration de l'impression */
        @media print {
          .sr-only,
          .accessibility-controls,
          nav,
          footer {
            display: none !important;
          }

          body {
            font-size: 12pt;
            line-height: 1.4;
            color: black;
            background: white;
          }

          a {
            text-decoration: underline;
          }

          a[href]:after {
            content: " (" attr(href) ")";
          }
        }
      `}</style>

      {/* Référence pour le contenu principal */}
      <div ref={mainContentRef} tabIndex="-1" className="sr-only">
        Contenu principal
      </div>
    </>
  );
};

export default AccessibilityEnhancer;
