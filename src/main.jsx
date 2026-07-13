import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// This finds the <div id="root"> from index.html and tells React:
// "render my whole <App /> component tree inside here."
// StrictMode helps catch bugs during development (it doesn't affect production).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
