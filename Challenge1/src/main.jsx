import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Infocard from './Infocard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="grid-system">
      <Infocard />
      <Infocard />
      <Infocard />
      <Infocard />
      <Infocard />
      <Infocard />
    </div>  
    
  </StrictMode>,
)
