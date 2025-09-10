import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

// Configuration globale pour react-hot-toast
const toastOptions = {
  duration: 4000,
  position: 'top-right',
  style: {
    background: '#363636',
    color: '#fff',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
  },
  success: {
    duration: 3000,
    iconTheme: {
      primary: '#10b981',
      secondary: '#fff',
    },
  },
  error: {
    duration: 5000,
    iconTheme: {
      primary: '#ef4444',
      secondary: '#fff',
    },
  },
}

// Optimisation des performances
const root = createRoot(document.getElementById('root'))

root.render(
  <StrictMode>
    <App />
    <Toaster toastOptions={toastOptions} />
  </StrictMode>,
)
