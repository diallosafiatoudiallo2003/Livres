import { lazy, Suspense } from 'react';
import Layout from '../components/Layout/Layout';
import ProtectedRoute from '../components/Auth/ProtectedRoute';
import AdminRoute from '../components/Auth/AdminRoute';

// Lazy loading des pages pour de meilleures performances
const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Auth/Login'));
const Register = lazy(() => import('../pages/Auth/Register'));
const Search = lazy(() => import('../pages/Search/Search'));
const Cart = lazy(() => import('../pages/Cart/Cart'));
const BookDetails = lazy(() => import('../pages/Books/BookDetails'));
const Library = lazy(() => import('../pages/Library/Library'));
const Profile = lazy(() => import('../pages/Profile/Profile'));
const Admin = lazy(() => import('../pages/Admin/Admin'));
const Favorites = lazy(() => import('../pages/Favorites/Favorites'));
const Notifications = lazy(() => import('../pages/Notifications/Notifications'));
const AuthorDashboard = lazy(() => import('../pages/Author/AuthorDashboard'));
const Reader = lazy(() => import('../pages/Reader/Reader'));
const PWADashboard = lazy(() => import('../pages/PWA/PWADashboard'));

// Composant de chargement
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
  </div>
);

// Wrapper pour le lazy loading
const LazyWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner />}>
    {children}
  </Suspense>
);

// Configuration des routes
export const routes = [
  // Routes publiques (sans layout)
  {
    path: '/login',
    element: (
      <LazyWrapper>
        <Login />
      </LazyWrapper>
    ),
  },
  {
    path: '/register',
    element: (
      <LazyWrapper>
        <Register />
      </LazyWrapper>
    ),
  },
  
  // Routes avec layout
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <LazyWrapper>
            <Home />
          </LazyWrapper>
        ),
      },
      {
        path: 'search',
        element: (
          <LazyWrapper>
            <Search />
          </LazyWrapper>
        ),
      },
      {
        path: 'cart',
        element: (
          <LazyWrapper>
            <Cart />
          </LazyWrapper>
        ),
      },
      {
        path: 'books/:id',
        element: (
          <LazyWrapper>
            <BookDetails />
          </LazyWrapper>
        ),
      },
      
      // Routes protégées
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'library',
            element: (
              <LazyWrapper>
                <Library />
              </LazyWrapper>
            ),
          },
          {
            path: 'profile',
            element: (
              <LazyWrapper>
                <Profile />
              </LazyWrapper>
            ),
          },
          {
            path: 'favorites',
            element: (
              <LazyWrapper>
                <Favorites />
              </LazyWrapper>
            ),
          },
          {
            path: 'notifications',
            element: (
              <LazyWrapper>
                <Notifications />
              </LazyWrapper>
            ),
          },
          {
            path: 'author',
            element: (
              <LazyWrapper>
                <AuthorDashboard />
              </LazyWrapper>
            ),
          },
          {
            path: 'reader/:bookId',
            element: (
              <LazyWrapper>
                <Reader />
              </LazyWrapper>
            ),
          },
          {
            path: 'pwa',
            element: (
              <LazyWrapper>
                <PWADashboard />
              </LazyWrapper>
            ),
          },
        ],
      },
      
      // Routes admin
      {
        element: <AdminRoute />,
        children: [
          {
            path: 'admin',
            element: (
              <LazyWrapper>
                <Admin />
              </LazyWrapper>
            ),
          },
        ],
      },
    ],
  },
];

// Route 404
export const notFoundRoute = {
  path: '*',
  element: (
    <Layout>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-8">Page non trouvée</p>
          <a 
            href="/" 
            className="bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    </Layout>
  ),
};
