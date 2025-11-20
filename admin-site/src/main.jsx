import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './amplifyConfig'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './styles/dark.css'



// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'
// Opcional: JS de Bootstrap (para dropdowns, modals, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
