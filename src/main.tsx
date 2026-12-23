import '@fontsource-variable/overpass'
import '@fontsource-variable/overpass-mono'
import './styles.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'

const root = document.getElementById('root')!
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
