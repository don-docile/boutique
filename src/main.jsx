import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'
import { TransactionsProvider } from './contexts/TransactionsContext.jsx'
import { NetWorkProvider } from './NetworkContext.jsx'
import { ProduitsProvider } from './contexts/ProduitsContext'
import { AuthProvider } from './contexts/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProduitsProvider> 
      <TransactionsProvider>
        <NetWorkProvider>
            <AuthProvider> 
              <App />
            </AuthProvider>
        </NetWorkProvider>
      </TransactionsProvider>
    </ProduitsProvider>
  </StrictMode>
)
