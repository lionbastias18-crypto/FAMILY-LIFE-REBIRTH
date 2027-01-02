import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import BackgroundAudio from './BackgroundAudio'
import './style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <BackgroundAudio />
  </React.StrictMode>
)