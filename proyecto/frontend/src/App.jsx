import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router-dom';

export default function App() {

  const [correo,setCorreo] =useState('');
  const [contraseña,setContraseña] =useState('');
  const [mensaje,setMensaje] = useState('');
  const [cuenta,setCuenta] = useState('');

    const navigate = useNavigate(); 

  const Logeo = async()=>{

    try{
      const respuesta =await fetch('http://localhost:3000/Usuario/Login',{
        method:'POST',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({ correo, contraseña })
      });

      const data = await respuesta.json();
      
      setMensaje(data);
      if(!respuesta.ok){
        alert('credenciales invalidas')
      }
      alert('se inicio sesion')
      
      localStorage.setItem("idUsuario", data.usuario.id);
      navigate('/Foro');

    }catch (error){
      setMensaje(error.message)
    }
  }
 
  return (
    <>
    <style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Bitcount+Prop+Double:wght@100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');
</style>
    
      <div className='login'>
        
        <p className='letra'>Iniciar sesion</p>
        <div className='formulario'>
          <div className='campos'>
            <TextField id="outlined-basic" label="correo" value={correo} onChange={(e)=>setCorreo(e.target.value)} variant="outlined" />
            <TextField id="outlined-basic" label="contraseña" value={contraseña} onChange={(e) => setContraseña(e.target.value)} variant="outlined" />
          </div>
          <div>
          <Button variant="contained" onClick={Logeo}>iniciar sesion</Button>
          </div>
          <div>
            <a href="">¿Olvidaste tu contraseña?</a>
          </div>
          <div>
          <Button variant="contained" color='success' onClick={()=>navigate('/Registro')}>Crear cuenta</Button>
          </div>
        </div>
        
        
      </div>
    </>
  )
}


