import '../registro/registro.css';
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import axios from "axios";


export default function Registro (){

    const navigate = useNavigate();
    const [nombre,setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [correo,setCorreo] = useState('');
    const [contraseña,setContraseña] = useState ('');
    const [cuenta,setCuenta] = useState('');

    const crearCuenta = async () =>{
    try{
      const respuesta = await fetch('http://localhost:3000/Usuario/Crear',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({nombre,apellido,contraseña,correo})
    })
        const data=await respuesta.json();
        setCuenta(data);
        
        alert(`Se le envio un correo para confirmar registro`);


    }catch(error){
      setCuenta(error.message)
    }
    
  }

    return(
        <div className="fondo-Registro">
            
            <div className='contenedor'>
                <div className='central'>
                    <TextField className='largo' id="outlined-basic" label="nombre" value={nombre} onChange={(e)=>setNombre(e.target.value)} variant="outlined" />
                    <TextField className='largo' id="outlined-basic" label="apellido" value={apellido} onChange={(e)=>setApellido(e.target.value)} variant="outlined" />
                    <TextField className='largo' id="outlined-basic" label="correo" value={correo} onChange={(e)=>setCorreo(e.target.value)} variant="outlined" />
                    <TextField className='largo' id="outlined-basic" label="contraseña" value={contraseña} onChange={(e)=>setContraseña(e.target.value)} variant="outlined" /> 
                    <p>"Se le enviara un correo de autentificacion"</p>                 
                    <Button className='largo' variant="contained" onClick={crearCuenta}>Enviar</Button>
                    <div>
                        <a onClick={()=>navigate('/')}>¿Ya tienes una cuenta?</a>
                    </div>
                </div>

            </div>

        </div>
    )
}