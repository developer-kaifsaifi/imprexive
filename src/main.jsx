
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ReactLenis from "lenis/react";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ReactLenis
          root
          options={{
            lerp: 0.1,
            smooth: true,
            smoothTouch: false,
            duration: 1.2,
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
          }}
        >
    <App />
    </ReactLenis>
  </BrowserRouter>
)
