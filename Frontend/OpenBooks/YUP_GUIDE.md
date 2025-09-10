# Guide d'utilisation de Yup pour la validation des formulaires

## 📦 Installation

```bash
npm install yup
```

## 🚀 Utilisation rapide

### 1. Schémas de validation prédéfinis

Le projet inclut déjà des schémas de validation pour les cas d'usage courants :

```javascript
import { 
  loginSchema, 
  registerSchema, 
  profileSchema, 
  reviewSchema,
  searchSchema 
} from '../utils/validationSchemas';
```

### 2. Composant ValidatedForm

Utilisez le composant `ValidatedForm` pour créer des formulaires validés automatiquement :

```javascript
import ValidatedForm from '../components/Forms/ValidatedForm';
import { loginSchema } from '../utils/validationSchemas';

const MyLoginPage = () => {
  const handleSubmit = async (formData) => {
    // formData contient les données validées
    console.log('Données validées:', formData);
  };

  return (
    <ValidatedForm
      schema={loginSchema}
      onSubmit={handleSubmit}
      submitText="Se connecter"
    />
  );
};
```

## 📋 Schémas disponibles

### LoginSchema
```javascript
{
  email: string (requis, format email),
  password: string (requis)
}
```

### RegisterSchema
```javascript
{
  firstName: string (requis, 2-50 caractères),
  lastName: string (requis, 2-50 caractères),
  email: string (requis, format email),
  password: string (requis, 8+ caractères, complexité requise),
  confirmPassword: string (requis, doit correspondre au mot de passe),
  acceptTerms: boolean (requis, doit être true)
}
```

### ProfileSchema
```javascript
{
  firstName: string (requis, 2-50 caractères),
  lastName: string (requis, 2-50 caractères),
  email: string (requis, format email),
  bio: string (optionnel, max 500 caractères),
  phone: string (optionnel, format téléphone)
}
```

### ReviewSchema
```javascript
{
  rating: number (requis, 1-5),
  title: string (requis, 5-100 caractères),
  comment: string (requis, 10-1000 caractères)
}
```

## 🛠️ Créer vos propres schémas

### Schéma simple
```javascript
import * as yup from 'yup';

const mySchema = yup.object({
  name: yup
    .string()
    .required('Le nom est requis')
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères'),
  
  email: yup
    .string()
    .required('L\'email est requis')
    .email('Format d\'email invalide'),
  
  age: yup
    .number()
    .required('L\'âge est requis')
    .min(18, 'Vous devez avoir au moins 18 ans')
    .max(120, 'Âge invalide')
});
```

### Validation conditionnelle
```javascript
const conditionalSchema = yup.object({
  hasPhone: yup.boolean(),
  phone: yup.string().when('hasPhone', {
    is: true,
    then: yup.string().required('Le téléphone est requis'),
    otherwise: yup.string().optional()
  })
});
```

### Validation personnalisée
```javascript
const customSchema = yup.object({
  password: yup
    .string()
    .required('Le mot de passe est requis')
    .test('password-strength', 'Le mot de passe est trop faible', (value) => {
      // Votre logique de validation personnalisée
      const hasUpperCase = /[A-Z]/.test(value);
      const hasLowerCase = /[a-z]/.test(value);
      const hasNumbers = /\d/.test(value);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
      
      return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
    })
});
```

## 🎯 Utilisation avancée

### Hook personnalisé useFormValidation

```javascript
import { useFormValidation } from '../utils/validationSchemas';

const MyComponent = () => {
  const {
    data,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    setData
  } = useFormValidation(mySchema, initialData);

  const handleSubmit = async () => {
    const { isValid, data: validatedData } = await validateForm();
    if (isValid) {
      // Traiter les données validées
      console.log(validatedData);
    }
  };

  return (
    <form>
      <input
        value={data.name || ''}
        onChange={(e) => handleChange('name', e.target.value)}
        onBlur={() => handleBlur('name')}
      />
      {touched.name && errors.name && (
        <span className="error">{errors.name}</span>
      )}
    </form>
  );
};
```

### Validation en temps réel

```javascript
const RealTimeValidation = () => {
  const { data, errors, handleChange, handleBlur } = useFormValidation(mySchema);

  return (
    <div>
      <input
        type="email"
        value={data.email || ''}
        onChange={(e) => handleChange('email', e.target.value)}
        onBlur={() => handleBlur('email')}
        className={errors.email ? 'error' : 'valid'}
      />
      {errors.email && <span className="error-message">{errors.email}</span>}
    </div>
  );
};
```

## 🎨 Personnalisation du style

Le composant `ValidatedForm` utilise des classes Tailwind CSS pour le style :

- **Champs valides** : Bordure verte avec icône de validation
- **Champs invalides** : Bordure rouge avec message d'erreur
- **Champs en focus** : Anneau de focus coloré
- **Animations** : Transitions fluides avec Framer Motion

### Personnaliser les styles

```javascript
// Dans votre CSS ou Tailwind
.error {
  @apply border-red-300 focus:border-red-500 focus:ring-red-200;
}

.valid {
  @apply border-green-300 focus:border-green-500 focus:ring-green-200;
}

.error-message {
  @apply text-red-600 text-sm mt-1;
}
```

## 🔧 Fonctions utilitaires

### validateForm
```javascript
import { validateForm } from '../utils/validationSchemas';

const result = await validateForm(schema, data);
if (result.isValid) {
  console.log('Données validées:', result.data);
} else {
  console.log('Erreurs:', result.errors);
}
```

### Validation partielle
```javascript
// Valider un seul champ
try {
  await schema.validateAt('email', { email: 'test@example.com' });
  console.log('Email valide');
} catch (error) {
  console.log('Erreur email:', error.message);
}
```

## 📝 Exemples complets

### Formulaire d'inscription
```javascript
import ValidatedForm from '../components/Forms/ValidatedForm';
import { registerSchema } from '../utils/validationSchemas';

const RegisterPage = () => {
  const handleRegister = async (formData) => {
    try {
      // Appel API d'inscription
      const response = await registerUser(formData);
      toast.success('Inscription réussie !');
    } catch (error) {
      toast.error('Erreur lors de l\'inscription');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1>Créer un compte</h1>
      <ValidatedForm
        schema={registerSchema}
        onSubmit={handleRegister}
        submitText="S'inscrire"
      />
    </div>
  );
};
```

### Formulaire de recherche avancée
```javascript
import { searchSchema } from '../utils/validationSchemas';

const AdvancedSearch = () => {
  const handleSearch = async (formData) => {
    // formData contient query, category, priceMin, priceMax
    const results = await searchBooks(formData);
    setSearchResults(results);
  };

  return (
    <ValidatedForm
      schema={searchSchema}
      onSubmit={handleSearch}
      submitText="Rechercher"
    />
  );
};
```

## 🚨 Gestion des erreurs

### Erreurs de validation
```javascript
try {
  await schema.validate(data);
} catch (error) {
  // error.inner contient toutes les erreurs
  error.inner.forEach(err => {
    console.log(`${err.path}: ${err.message}`);
  });
}
```

### Messages d'erreur personnalisés
```javascript
const schema = yup.object({
  email: yup
    .string()
    .required('Veuillez saisir votre adresse email')
    .email('Format d\'email incorrect')
});
```

## 🎯 Bonnes pratiques

1. **Validation côté client ET serveur** : Yup pour le client, validation serveur pour la sécurité
2. **Messages d'erreur clairs** : Des messages en français, spécifiques et utiles
3. **Validation en temps réel** : Valider les champs quand l'utilisateur les quitte
4. **Feedback visuel** : Utiliser des couleurs et icônes pour indiquer l'état
5. **Accessibilité** : Associer les erreurs aux champs avec `aria-describedby`

## 🔗 Ressources

- [Documentation officielle Yup](https://github.com/jquense/yup)
- [Exemples de validation](https://github.com/jquense/yup#api)
- [Schémas complexes](https://github.com/jquense/yup#mixedtestname-string-message-string--function-test-function-schema)


