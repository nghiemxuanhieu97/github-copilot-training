import { createRoot } from 'react-dom/client'
import './index.css'
import './utils/gsap'    // registers GSAP plugins once at startup
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
