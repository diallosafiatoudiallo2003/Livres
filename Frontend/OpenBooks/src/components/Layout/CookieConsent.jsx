import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Settings, Check, X } from 'lucide-react';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [openPrefs, setOpenPrefs] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: true, marketing: false, functional: true });

  useEffect(() => {
    const saved = localStorage.getItem('cookie-consent');
    if (!saved) {
      setVisible(true);
    } else {
      try { setPrefs(JSON.parse(saved)); } catch {}
    }
  }, []);

  const save = (p) => {
    localStorage.setItem('cookie-consent', JSON.stringify(p));
    setPrefs(p);
    setVisible(false);
    setOpenPrefs(false);
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[680px]">
        <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-blue-600/10">
              <Shield className="w-5 h-5 text-blue-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Cookies & Confidentialité</h3>
              <p className="text-sm text-gray-600 mt-1">Nous utilisons des cookies pour assurer le bon fonctionnement et améliorer votre expérience. Vous pouvez personnaliser vos préférences.</p>
              {openPrefs && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { key: 'functional', label: 'Fonctionnels', desc: 'Nécessaires au site', locked: true },
                    { key: 'analytics', label: 'Analytics', desc: 'Mesure d’audience' },
                    { key: 'marketing', label: 'Marketing', desc: 'Contenu personnalisé' }
                  ].map(opt => (
                    <label key={opt.key} className={`border rounded-lg p-3 flex items-start gap-2 ${opt.locked ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:border-gray-300'}`}>
                      <input type="checkbox" checked={prefs[opt.key]} onChange={() => !opt.locked && setPrefs(prev => ({ ...prev, [opt.key]: !prev[opt.key] }))} disabled={opt.locked} className="mt-1" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{opt.label}</div>
                        <div className="text-xs text-gray-600">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {!openPrefs ? (
                  <>
                    <button onClick={() => save({ functional: true, analytics: true, marketing: true })} className="bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-800 inline-flex items-center gap-2">
                      <Check className="w-4 h-4" /> Tout accepter
                    </button>
                    <button onClick={() => save({ functional: true, analytics: false, marketing: false })} className="bg-gray-100 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-200 inline-flex items-center gap-2">
                      <X className="w-4 h-4" /> Tout refuser (hors nécessaires)
                    </button>
                    <button onClick={() => setOpenPrefs(true)} className="text-sm font-medium px-4 py-2 rounded-lg inline-flex items-center gap-2 border border-gray-300 hover:bg-gray-50">
                      <Settings className="w-4 h-4" /> Personnaliser
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => save(prefs)} className="bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-800 inline-flex items-center gap-2">
                      <Check className="w-4 h-4" /> Enregistrer mes choix
                    </button>
                    <button onClick={() => { setOpenPrefs(false); }} className="bg-gray-100 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-200">Annuler</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieConsent;


