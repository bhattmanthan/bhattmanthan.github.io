import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// production home page is prerendered by scripts/prerender.js; dev and 404.html start empty
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
