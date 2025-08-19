import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/style.css'
import Section from './components/components.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Section section='Information' />
    <Section section='Education' />
    <Section section='Experience' />
  </StrictMode>,
)
