import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx' // ← NAYA
 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>   {/* ← NAYA: poori app wrap ki */}
      <App />
    </ThemeProvider>
  </StrictMode>
)