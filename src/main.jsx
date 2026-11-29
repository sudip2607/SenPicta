// SenPicta - Final Version V1.0
// Released: September 16, 2025
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/josefin-sans/300.css'
import '@fontsource/josefin-sans/400.css'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './contexts/ThemeContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
