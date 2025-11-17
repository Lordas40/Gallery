import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './BuildAssets/BuildCss/pageStyle.css'
import App from './BuildPage.jsx'
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
