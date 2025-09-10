import * as yup from 'yup';
import { useState } from 'react';

// Schéma de validation pour l'inscription
export const registerSchema = yup.object({
  firstName: yup
    .string()
    .required('Le prénom est requis')
    .min(1, 'Le prénom doit contenir au moins 1 caractère')
    .max(50, 'Le prénom ne peut pas dépasser 50 caractères')
    .trim(),
  
  lastName: yup
    .string()
    .required('Le nom est requis')
    .min(1, 'Le nom doit contenir au moins 1 caractère')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères')
    .trim(),
  
  email: yup
    .string()
    .required('L\'email est requis')
    .email('Format d\'email invalide')
    .max(100, 'L\'email ne peut pas dépasser 100 caractères')
    .lowercase(),
  
  phone: yup
    .string()
    .required('Le téléphone est requis')
    .min(8, 'Le téléphone doit contenir au moins 8 caractères')
    .max(20, 'Le téléphone ne peut pas dépasser 20 caractères')
    .trim(),
  
  password: yup
    .string()
    .required('Le mot de passe est requis')
    .min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  
  confirmPassword: yup
    .string()
    .required('La confirmation du mot de passe est requise')
    .oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre'),
  
  acceptTerms: yup
    .boolean()
    .oneOf([true], 'Vous devez accepter les conditions d\'utilisation')
});

// Schéma de validation pour la connexion
export const loginSchema = yup.object({
  email: yup
    .string()
    .required('L\'email est requis')
    .email('Format d\'email invalide'),
  
  password: yup
    .string()
    .required('Le mot de passe est requis')
});

// Schéma de validation pour le profil utilisateur
export const profileSchema = yup.object({
  firstName: yup
    .string()
    .required('Le prénom est requis')
    .min(1, 'Le prénom doit contenir au moins 1 caractère')
    .max(50, 'Le prénom ne peut pas dépasser 50 caractères')
    .trim(),
  
  lastName: yup
    .string()
    .required('Le nom est requis')
    .min(1, 'Le nom doit contenir au moins 1 caractère')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères')
    .trim(),
  
  email: yup
    .string()
    .required('L\'email est requis')
    .email('Format d\'email invalide')
    .lowercase(),
  
  bio: yup
    .string()
    .max(500, 'La bio ne peut pas dépasser 500 caractères'),
  
  phone: yup
    .string()
    .required('Le téléphone est requis')
    .min(8, 'Le téléphone doit contenir au moins 8 caractères')
    .max(20, 'Le numéro de téléphone ne peut pas dépasser 20 caractères')
    .trim()
});

// Schéma de validation pour les avis
export const reviewSchema = yup.object({
  rating: yup
    .number()
    .required('La note est requise')
    .min(1, 'La note doit être entre 1 et 5')
    .max(5, 'La note doit être entre 1 et 5'),
  
  title: yup
    .string()
    .required('Le titre de l\'avis est requis')
    .min(5, 'Le titre doit contenir au moins 5 caractères')
    .max(100, 'Le titre ne peut pas dépasser 100 caractères'),
  
  comment: yup
    .string()
    .required('Le commentaire est requis')
    .min(10, 'Le commentaire doit contenir au moins 10 caractères')
    .max(1000, 'Le commentaire ne peut pas dépasser 1000 caractères')
});

// Schéma de validation pour la recherche
export const searchSchema = yup.object({
  query: yup
    .string()
    .min(2, 'La recherche doit contenir au moins 2 caractères')
    .max(100, 'La recherche ne peut pas dépasser 100 caractères'),
  
  category: yup
    .string(),
  
  priceMin: yup
    .number()
    .min(0, 'Le prix minimum ne peut pas être négatif'),
  
  priceMax: yup
    .number()
    .min(0, 'Le prix maximum ne peut pas être négatif')
    .test('price-range', 'Le prix maximum doit être supérieur au prix minimum', function(value) {
      const { priceMin } = this.parent;
      if (priceMin && value && Number(value) <= Number(priceMin)) {
        return false;
      }
      return true;
    })
});

// Fonction utilitaire pour valider un formulaire
export const validateForm = async (schema, data) => {
  try {
    const validatedData = await schema.validate(data, { abortEarly: false });
    return { isValid: true, data: validatedData, errors: {} };
  } catch (error) {
    const errors = {};
    error.inner.forEach((err) => {
      errors[err.path] = err.message;
    });
    return { isValid: false, data: null, errors };
  }
};

// Hook personnalisé pour la validation en temps réel
export const useFormValidation = (schema, initialData = {}) => {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = async (fieldName, value) => {
    try {
      await schema.validateAt(fieldName, { ...data, [fieldName]: value });
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    } catch (error) {
      setErrors(prev => ({ ...prev, [fieldName]: error.message }));
    }
  };

  const handleChange = (fieldName, value) => {
    setData(prev => ({ ...prev, [fieldName]: value }));
    if (touched[fieldName]) {
      validateField(fieldName, value);
    }
  };

  const handleBlur = (fieldName) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, data[fieldName]);
  };

  const validateForm = async () => {
    try {
      const validatedData = await schema.validate(data, { abortEarly: false });
      setErrors({});
      return { isValid: true, data: validatedData };
    } catch (error) {
      const newErrors = {};
      error.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
      return { isValid: false, data: null };
    }
  };

  return {
    data,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    setData
  };
};
