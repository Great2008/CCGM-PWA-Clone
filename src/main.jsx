import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { HelmetProvider } from 'react-helmet-async'

const rootElement = document.getElementById('root')

function showStartupError(error) {
  console.error('CCG World failed to start:', error)
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#f8faf8;color:#173321;font-family:system-ui,sans-serif;text-align:center">
        <div>
          <h1 style="font-size:24px;margin-bottom:10px">CCG World couldn't load</h1>
          <p style="max-width:420px;line-height:1.6;margin:0 auto 18px">The page encountered a startup problem. Please refresh to try again.</p>
          <button onclick="window.location.reload()" style="padding:12px 22px;border:0;border-radius:24px;background:#166534;color:white;font-weight:700">Refresh page</button>
        </div>
      </div>`
  }
  window.__ccgHideSplash?.()
}

function mount(Component, withAppProviders = false) {
  if (!rootElement) throw new Error('Missing #root mount element')
  const app = withAppProviders
    ? <BrowserRouter><AuthProvider><ThemeProvider><Component /></ThemeProvider></AuthProvider></BrowserRouter>
    : <Component />
  createRoot(rootElement).render(<StrictMode><HelmetProvider>{app}</HelmetProvider></StrictMode>)
  window.__ccgHideSplash?.()
}

// Keep the admin panel's independent startup path unchanged.
if (window.location.pathname.startsWith('/admin')) {
  import('./admin/AdminApp')
    .then(({ default: AdminApp }) => mount(AdminApp))
    .catch(showStartupError)
} else {
  import('./App')
    .then(({ default: App }) => mount(App, true))
    .catch(showStartupError)
}
