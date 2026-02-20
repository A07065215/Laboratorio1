import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hola from'./hola.jsx'
import Segundo from './segundo.jsx'
import Tercer from'./tercer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Hola />
    <Segundo /> 
    <Tercer />
  </StrictMode>,
)
