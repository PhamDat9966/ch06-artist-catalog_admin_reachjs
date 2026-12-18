import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// CSS: 
// import './assets/asset/bootstrap/dist/css/bootstrap.min.css'
// import './assets/css/font-awesome/css/font-awesome.min.css'
// import './assets/asset/nprogress/nprogress.css'
// import './assets/asset/iCheck/skins/flat/green.css'
// import './assets/asset/bootstrap-progressbar/css/bootstrap-progressbar-3.3.4.min.css'
// import './assets/css/custom.min.css'
// import './assets/css/mycss.css'

// // JS: 
// import './assets/js/jquery/dist/jquery.min.js' 
// import './assets/asset/bootstrap/dist/js/bootstrap.min.js'
// import './assets/js/fastclick/lib/fastclick.js'
// import './assets/asset/nprogress/nprogress.js'
// import './assets/asset/bootstrap-progressbar/bootstrap-progressbar.min.js'
// import './assets/asset/iCheck/icheck.min.js'
// import './assets/js/custom.min.js'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
