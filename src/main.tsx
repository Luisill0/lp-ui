import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.tsx'

import { Navbar } from './components/index.ts'

import './index.css'
import { GlobalContextProvider } from './context/global/GlobalContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalContextProvider>
      <Navbar />
      <App />
    </GlobalContextProvider>
  </StrictMode>,
)
