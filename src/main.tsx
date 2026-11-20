import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { AppRouter } from './routes/AppRouter'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppRouter />
    <Toaster
      position="top-center"
      toastOptions={{
        style: { background: '#1A1A1E', color: '#F5F4F0', border: '1px solid #2A2A30' },
      }}
    />
  </React.StrictMode>
)
