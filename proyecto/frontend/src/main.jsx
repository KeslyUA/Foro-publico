
import './index.css'
import App from './App.jsx'
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Foro from './modulos/foro/foro.jsx';
import Registro from './modulos/Registro/registro.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />      
      <Route path="/Foro" element={<Foro />} /> 
      <Route path='/Registro' element= {<Registro />}/>
    </Routes>
  </BrowserRouter>
)
