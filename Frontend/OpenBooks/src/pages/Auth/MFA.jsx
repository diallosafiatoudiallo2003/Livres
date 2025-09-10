import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import { useAuth } from '../../contexts/AuthContext';

const MFA = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyMfa, resendMfa } = useAuth();

  const [email, setEmail] = useState(location.state?.email || '');
  const [mfaToken, setMfaToken] = useState(location.state?.mfaToken || '');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (!email || !mfaToken) {
      console.warn('MFA: Données manquantes, redirection vers login');
      navigate('/login', { replace: true });
    }
  }, [email, mfaToken, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await verifyMfa({ code, email, mfaToken });
    setIsLoading(false);
    if (result.success) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  };

  const resend = async () => {
    setIsResending(true);
    await resendMfa({ email, mfaToken });
    setIsResending(false);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-blue-50 py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full space-y-8"
        >
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-700 p-3 rounded-full shadow-md">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Vérification MFA</h2>
            <p className="text-gray-600">Entrez le code envoyé à votre appareil</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={submit} className="space-y-6">
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-900 mb-2">
                  Code à 6 chiffres <span className="text-red-500">*</span>
                </label>
                <input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  required
                  autoComplete="one-time-code"
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition tracking-widest text-center text-lg"
                />
                <p className="mt-1 text-sm text-gray-600">
                  Entrez le code reçu par email à {email}
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading || code.length !== 6}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-xl py-3 text-lg font-medium shadow transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Vérification...' : 'Vérifier'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={resend}
                disabled={isResending}
                className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-800"
              >
                <RefreshCw className="w-4 h-4" />
                {isResending ? 'Envoi...' : 'Renvoyer le code'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default MFA;


