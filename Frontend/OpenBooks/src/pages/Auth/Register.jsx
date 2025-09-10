import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { registerSchema } from '../../utils/validationSchemas';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';

// InputField
const InputField = ({ label, icon: Icon, type='text', name, value, onChange, placeholder, error, showToggle, onToggle, required = false }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-900 mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`block w-full rounded-xl border pl-10 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
          error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
        }`}
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {type === 'password' ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      )}
    </div>
    {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
  </div>
);

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const newFormData = { ...formData, [e.target.name]: e.target.value };
    setFormData(newFormData);
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    console.log('Form data updated:', newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerSchema.validate(formData, { abortEarly: false });
      setErrors({});
    } catch (err) {
      const validationErrors = {};
      err.inner.forEach(error => { validationErrors[error.path] = error.message });
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const result = await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
      if (result.success) navigate('/');
    } catch (err) {
      console.error('Erreur d\'inscription:', err);
    } finally {
      setIsLoading(false);
    }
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
          {/* Header Formulaire */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-700 p-3 rounded-full shadow-md">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Créer un compte</h2>
            <p className="text-gray-600">Rejoignez OpenBooks et commencez votre voyage de lecture</p>
          </div>

          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Prénom"
                  icon={User}
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Prénom"
                  error={errors.firstName}
                  required
                />
                <InputField
                  label="Nom"
                  icon={User}
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Nom"
                  error={errors.lastName}
                  required
                />
              </div>
              <InputField
                label="Email"
                icon={Mail}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="votre@email.com"
                error={errors.email}
                required
              />
              <InputField
                label="Téléphone"
                icon={Phone}
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+221 77 123 45 67"
                error={errors.phone}
                required
              />
              <InputField
                label="Mot de passe"
                icon={Lock}
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Votre mot de passe"
                error={errors.password}
                showToggle
                onToggle={() => setShowPassword(!showPassword)}
                required
              />
              <InputField
                label="Confirmer le mot de passe"
                icon={Lock}
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirmez votre mot de passe"
                error={errors.confirmPassword}
                showToggle
                onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                required
              />

              <div className="flex items-start">
                <input id="terms" name="terms" type="checkbox" required className="h-4 w-4 text-blue-700 focus:ring-blue-500 border-gray-300 rounded mt-1"/>
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                  J'accepte les{' '}
                  <Link to="/terms" className="text-blue-700 hover:text-blue-800">conditions d'utilisation</Link> et la{' '}
                  <Link to="/privacy" className="text-blue-700 hover:text-blue-800">politique de confidentialité</Link>
                </label>
              </div>

              {/* Debug temporaire */}
              {console.log('Debug Register:', { 
                isLoading, 
                errors: Object.keys(errors), 
                formData, 
                disabled: isLoading || Object.keys(errors).length > 0 || !formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword 
              })}
              
              <button
                type="submit"
                disabled={isLoading || Object.keys(errors).length > 0 || !formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-xl py-3 text-lg font-medium shadow transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Création du compte...
                  </div>
                ) : 'Créer mon compte'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-700">
                Déjà un compte ? <Link to="/login" className="font-medium text-blue-700 hover:text-blue-800">Se connecter</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Register;
