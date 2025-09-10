import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { loginSchema } from '../../utils/validationSchemas';
import ValidatedForm from '../../components/Forms/ValidatedForm';
import toast from 'react-hot-toast';

const LoginWithValidation = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (formData) => {
    setIsLoading(true);
    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        toast.success('Connexion réussie !');
        navigate('/');
      } else {
        toast.error(result.error || 'Erreur de connexion');
      }
    } catch (error) {
      toast.error('Une erreur inattendue s\'est produite');
      console.error('Erreur de connexion:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Custom Field pour le password avec toggle
  const passwordField = {
    name: 'password',
    type: showPassword ? 'text' : 'password',
    label: 'Mot de passe',
    icon: Lock,
    placeholder: 'Votre mot de passe',
    showToggle: true,
    onToggle: () => setShowPassword(!showPassword)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-700 p-3 rounded-full shadow-md">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Connexion</h2>
          <p className="text-gray-600">Accédez à votre bibliothèque numérique</p>
        </div>

        {/* Formulaire */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <ValidatedForm
            schema={loginSchema}
            onSubmit={handleLogin}
            submitText={isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Connexion...
              </div>
            ) : 'Se connecter'}
            className="text-gray-900"
            customFields={{ password: passwordField }}
          />

          {/* Liens */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-gray-700 text-sm">
              Pas encore de compte ?{' '}
              <Link to="/register" className="font-medium text-blue-700 hover:text-blue-800">
                Créer un compte
              </Link>
            </p>
            <Link to="/forgot-password" className="text-blue-700 text-sm hover:text-blue-800">
              Mot de passe oublié ?
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-700 transition-colors">
            Retour à l'accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginWithValidation;
