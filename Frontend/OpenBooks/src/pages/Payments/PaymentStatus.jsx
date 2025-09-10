import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, ArrowRight } from 'lucide-react';
import { setDocumentTitle, setMetaDescription, setCanonical } from '../../utils/seo';

const PaymentStatus = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const purchaseId = searchParams.get('purchaseId');
  const transactionId = searchParams.get('transactionId');
  const status = searchParams.get('status'); // success | failed | pending (si renvoyé par la passerelle)

  const [state, setState] = useState({ phase: 'loading', message: 'Vérification du paiement...' });

  useEffect(() => {
    setDocumentTitle('Statut du paiement');
    setMetaDescription('Vérification et confirmation du paiement de votre achat OpenBooks');
    setCanonical(window.location.href);
  }, []);

  useEffect(() => {
    if (!purchaseId) {
      setState({ phase: 'error', message: 'Identifiant de commande manquant.' });
      return;
    }

    const run = async () => {
      try {
        // Si on a un statut et un transactionId renvoyés par la passerelle, on déclenche le traitement côté backend
        if (transactionId && status) {
          setState({ phase: 'processing', message: 'Validation du paiement...' });
          await axios.post(`/purchases/${purchaseId}/process-payment`, {
            transactionId,
            paymentStatus: status
          });
        }

        // Polling du statut de l'achat jusqu'à confirmation
        setState({ phase: 'polling', message: 'Confirmation du paiement en cours...' });
        for (let i = 0; i < 20; i++) {
          const resp = await axios.get(`/purchases/${purchaseId}`);
          const currentStatus = resp.data?.data?.statutPaiement;
          if (currentStatus === 'complete') {
            setState({ phase: 'success', message: 'Paiement confirmé !' });
            setTimeout(() => navigate('/library', { replace: true }), 1200);
            return;
          }
          if (currentStatus === 'echoue' || currentStatus === 'annule') {
            setState({ phase: 'fail', message: 'Paiement échoué ou annulé.' });
            return;
          }
          await new Promise(r => setTimeout(r, 1500));
        }
        setState({ phase: 'timeout', message: 'Délai dépassé, statut non confirmé.' });
      } catch (e) {
        setState({ phase: 'error', message: 'Erreur lors de la vérification du paiement.' });
      }
    };

    run();
  }, [purchaseId, transactionId, status, navigate]);

  const renderIcon = () => {
    switch (state.phase) {
      case 'success':
        return <CheckCircle2 className="w-12 h-12 text-green-600" />;
      case 'fail':
      case 'error':
        return <XCircle className="w-12 h-12 text-red-600" />;
      case 'polling':
      case 'processing':
      case 'loading':
      default:
        return <Clock className="w-12 h-12 text-yellow-600 animate-pulse" />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white max-w-md w-full rounded-2xl shadow p-8 text-center">
        <div className="flex justify-center mb-4">{renderIcon()}</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Statut du paiement</h1>
        <p className="text-gray-600 mb-6">{state.message}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/')} className="btn-secondary inline-flex items-center gap-2">
            Accueil <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => navigate('/library')} className="btn-primary inline-flex items-center gap-2">
            Bibliothèque <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentStatus;


