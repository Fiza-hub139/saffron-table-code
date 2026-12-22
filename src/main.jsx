import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
const root = document.getElementById('root')
root.firstElementChild ? hydrateRoot(root, <App />) : createRoot(root).render(<App />)
