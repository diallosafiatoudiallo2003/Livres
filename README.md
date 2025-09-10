# 📚 Plateforme de Livres Numériques

Une plateforme complète et moderne pour la vente, l'achat et la lecture de livres numériques, conçue pour connecter auteurs et lecteurs dans un écosystème sécurisé et innovant.

## 🌟 Vue d'ensemble

Cette plateforme offre une solution complète pour :
- **Auteurs** : Publier et vendre leurs œuvres numériques
- **Lecteurs** : Découvrir, acheter et lire des livres en ligne
- **Administrateurs** : Gérer la plateforme et modérer le contenu

## 🏗️ Architecture

Le projet est structuré en deux parties principales :

### Backend (Node.js/Express)
- API REST sécurisée
- Authentification JWT
- Base de données MongoDB
- Gestion des paiements
- Système de notifications

### Frontend (React/Vite)
- Interface utilisateur moderne
- Progressive Web App (PWA)
- Lecteur PDF intégré
- Responsive design
- Notifications push

## 🚀 Fonctionnalités Principales

### 👤 Gestion des Utilisateurs
- Inscription/Connexion sécurisée
- Vérification email
- Authentification à deux facteurs (2FA)
- Gestion des profils
- Système de rôles (lecteur, auteur, admin)

### 📖 Gestion des Livres
- Upload et publication de livres
- Lecteur PDF intégré avec marque-pages
- Système de catégories et tags
- Recherche avancée avec filtres
- Aperçus et extraits gratuits

### 💳 Système de Paiement
- Intégration Orange Money
- Paiements par carte bancaire
- Gestion des remboursements
- Historique des transactions
- Facturation automatique

### ⭐ Système Social
- Notes et avis détaillés
- Favoris et listes de lecture
- Partage sur réseaux sociaux
- Recommandations personnalisées

### 🔔 Notifications
- Notifications en temps réel
- Emails personnalisés
- Notifications push (PWA)
- Préférences utilisateur

### 📊 Analytics et Reporting
- Dashboard administrateur
- Statistiques de vente
- Analytics de lecture
- Rapports financiers

## 🛠️ Technologies

### Backend
- **Runtime** : Node.js
- **Framework** : Express.js
- **Base de données** : MongoDB Atlas
- **Authentification** : JWT + bcrypt
- **Upload** : Multer + Cloudinary
- **Email** : Nodemailer
- **Tests** : Jest

### Frontend
- **Framework** : React 18
- **Build** : Vite
- **Routing** : React Router
- **State** : Context API
- **UI** : CSS Modules
- **PWA** : Service Workers
- **Validation** : Yup

### DevOps & Sécurité
- **Sécurité** : Helmet, CORS, Rate Limiting
- **Monitoring** : Logs structurés
- **CI/CD** : GitHub Actions
- **Déploiement** : Docker ready

## 📁 Structure du Projet

```
ProjetLivre/
├── Backend/                    # API Node.js/Express
│   ├── models/                # Modèles MongoDB
│   ├── routes/                # Routes API
│   ├── middleware/            # Middlewares
│   ├── utils/                 # Utilitaires
│   ├── tests/                 # Tests unitaires
│   └── uploads/               # Fichiers uploadés
├── Frontend/OpenBooks/         # Application React
│   ├── src/
│   │   ├── components/        # Composants React
│   │   ├── pages/             # Pages principales
│   │   ├── contexts/          # Contexts React
│   │   └── utils/             # Utilitaires frontend
│   └── public/                # Fichiers statiques
└── README.md                  # Ce fichier
```

## 🚀 Installation Rapide

### Prérequis
- Node.js 16+
- MongoDB Atlas (gratuit)
- Git

### Backend
```bash
cd Backend
npm install
cp .env.example .env
# Configurer les variables d'environnement
npm run dev
```

### Frontend
```bash
cd Frontend/OpenBooks
npm install
npm run dev
```

## 🔧 Configuration

### Variables d'environnement Backend
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=votre_secret_jwt
EMAIL_USER=votre_email
EMAIL_PASS=votre_mot_de_passe
CLOUDINARY_CLOUD_NAME=votre_cloud_name
```

### Variables d'environnement Frontend
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=OpenBooks
```

## 📚 Documentation Détaillée

- [Backend README](./Backend/README.md) - Documentation complète de l'API
- [Frontend README](./Frontend/OpenBooks/README.md) - Guide du frontend React
- [API Documentation](./Backend/postman_collection.json) - Collection Postman

## 🧪 Tests

### Backend
```bash
cd Backend
npm test                    # Tests unitaires
npm run test:watch         # Mode watch
npm run test:coverage      # Couverture de code
```

### Frontend
```bash
cd Frontend/OpenBooks
npm test                   # Tests React
npm run test:e2e          # Tests end-to-end
```

## 🚀 Déploiement

### Production Backend
```bash
cd Backend
npm run build
npm start
```

### Production Frontend
```bash
cd Frontend/OpenBooks
npm run build
npm run preview
```

## 🔒 Sécurité

- Authentification JWT sécurisée
- Hachage bcrypt des mots de passe
- Protection CSRF et XSS
- Rate limiting anti-DDoS
- Validation stricte des entrées
- HTTPS obligatoire en production
- DRM pour la protection des livres

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📞 Support

- **Email** : support@openbooks.com
- **Issues** : [GitHub Issues](https://github.com/username/ProjetLivre/issues)
- **Documentation** : [Wiki](https://github.com/username/ProjetLivre/wiki)

---

**Développé avec ❤️ pour démocratiser l'accès à la lecture numérique**