import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { useFormValidation } from '../../utils/validationSchemas';

const ValidatedForm = ({ schema, onSubmit, initialData = {}, submitText = "Soumettre" }) => {
  const {
    data,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    setData
  } = useFormValidation(schema, initialData);

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { isValid, data: validatedData } = await validateForm();
    
    if (isValid) {
      try {
        await onSubmit(validatedData);
      } catch (error) {
        console.error('Erreur lors de la soumission:', error);
      }
    }
    
    setIsSubmitting(false);
  };

  const renderField = (fieldName, label, type = 'text', options = {}) => {
    const hasError = touched[fieldName] && errors[fieldName];
    const isValid = touched[fieldName] && !errors[fieldName] && data[fieldName];

    return (
      <div className="mb-6">
        <label htmlFor={fieldName} className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {schema.fields[fieldName]?.exclusiveTests?.required && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        
        <div className="relative">
          {type === 'textarea' ? (
            <textarea
              id={fieldName}
              value={data[fieldName] || ''}
              onChange={(e) => handleChange(fieldName, e.target.value)}
              onBlur={() => handleBlur(fieldName)}
              className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 ${
                hasError 
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                  : isValid 
                    ? 'border-green-300 focus:border-green-500 focus:ring-green-200'
                    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-200'
              } focus:outline-none focus:ring-2`}
              rows={options.rows || 4}
              placeholder={options.placeholder}
            />
          ) : type === 'select' ? (
            <select
              id={fieldName}
              value={data[fieldName] || ''}
              onChange={(e) => handleChange(fieldName, e.target.value)}
              onBlur={() => handleBlur(fieldName)}
              className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 ${
                hasError 
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                  : isValid 
                    ? 'border-green-300 focus:border-green-500 focus:ring-green-200'
                    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-200'
              } focus:outline-none focus:ring-2`}
            >
              {options.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : type === 'checkbox' ? (
            <div className="flex items-center">
              <input
                id={fieldName}
                type="checkbox"
                checked={data[fieldName] || false}
                onChange={(e) => handleChange(fieldName, e.target.checked)}
                onBlur={() => handleBlur(fieldName)}
                className={`h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 ${
                  hasError ? 'border-red-300' : ''
                }`}
              />
              <label htmlFor={fieldName} className="ml-2 text-sm text-gray-700">
                {options.label}
              </label>
            </div>
          ) : (
            <div className="relative">
              <input
                id={fieldName}
                type={type === 'password' && showPassword ? 'text' : type}
                value={data[fieldName] || ''}
                onChange={(e) => handleChange(fieldName, e.target.value)}
                onBlur={() => handleBlur(fieldName)}
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 ${
                  hasError 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                    : isValid 
                      ? 'border-green-300 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-300 focus:border-primary-500 focus:ring-primary-200'
                } focus:outline-none focus:ring-2 ${
                  type === 'password' ? 'pr-12' : ''
                }`}
                placeholder={options.placeholder}
              />
              
              {type === 'password' && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              )}
            </div>
          )}
          
          {/* Icônes de validation */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {hasError && <AlertCircle className="h-5 w-5 text-red-500" />}
            {isValid && <CheckCircle className="h-5 w-5 text-green-500" />}
          </div>
        </div>
        
        {/* Messages d'erreur */}
        {hasError && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 text-sm text-red-600 flex items-center"
          >
            <AlertCircle className="h-4 w-4 mr-1" />
            {errors[fieldName]}
          </motion.p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Champs dynamiques basés sur le schéma */}
      {Object.keys(schema.fields).map(fieldName => {
        const field = schema.fields[fieldName];
        const fieldType = field.type;
        
        // Déterminer le type d'input basé sur le nom du champ
        let inputType = 'text';
        let label = fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
        let options = {};
        
        if (fieldName.includes('password')) {
          inputType = 'password';
        } else if (fieldName.includes('email')) {
          inputType = 'email';
        } else if (fieldName.includes('phone')) {
          inputType = 'tel';
        } else if (fieldName.includes('bio') || fieldName.includes('comment')) {
          inputType = 'textarea';
        } else if (fieldName.includes('accept') || fieldName.includes('terms')) {
          inputType = 'checkbox';
          options = { label: 'J\'accepte les conditions d\'utilisation' };
        }
        
        // Personnaliser les labels
        if (fieldName === 'firstName') label = 'Prénom';
        if (fieldName === 'lastName') label = 'Nom';
        if (fieldName === 'confirmPassword') label = 'Confirmer le mot de passe';
        
        return renderField(fieldName, label, inputType, options);
      })}
      
      {/* Bouton de soumission */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
          isSubmitting
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
        }`}
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
            Chargement...
          </div>
        ) : (
          submitText
        )}
      </motion.button>
    </form>
  );
};

export default ValidatedForm;
