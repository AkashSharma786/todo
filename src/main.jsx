import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
   <div className='flex justify-center bg-blue-950 w-full h-full fixed top-0 left-0'>
      <App />
   </div>
    
  
)
