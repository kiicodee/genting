import React from 'react'
import ReactDOM from 'react-dom/client'
import { flushSync } from 'react-dom'
import './index.css'
import { AppRouter } from './routes/AppRouter'

const root = ReactDOM.createRoot(document.getElementById('root')!)

// Commit the initial route synchronously so tasteskill system.js / motion.js / layout.js / diagrams
// mount cleanly against the live DOM on first paint without modifying any kit file.
flushSync(() => {
  root.render(
    <React.StrictMode>
      <AppRouter />
    </React.StrictMode>
  )
})
