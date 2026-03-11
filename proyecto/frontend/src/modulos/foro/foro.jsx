import { useState } from 'react'
import { useEffect } from 'react'
import Button from '@mui/material/Button';
import '../foro/foro.css'
import TextareaAutosize from '@mui/material/TextareaAutosize';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownAltIcon from '@mui/icons-material/ThumbDownAlt';



export default function Foro() {
 
  const [publicacion,setPublicacion] = useState([]);
  const [comentario,setComentario] = useState([]);
  const [texto,setTexto] = useState('');
  const [textoComentario,setTextoComentario] = useState('');
  const [like,setLike] = useState('');
  const [dislike,setDislike] = useState('');
  const [valor,setValor] = useState(0);

  useEffect(( )=>{
    fetch('http://localhost:3000/Publicacion/Lista')
    .then(res => res.json())
    .then(data => setPublicacion(data))
  },[])

  useEffect(( )=>{
    fetch('http://localhost:3000/Comentario/Lista')
    .then(res => res.json())
    .then(data => {setComentario(Array.isArray(data) ? data : [])})
  },[])
  
  const GuardarPublicacion = async () =>{
    try{
        const idUsuario = localStorage.getItem("idUsuario");
        console.log("idusuario",idUsuario)
        const publicar = await fetch('http://localhost:3000/Publicacion/Crear',{
        method:'POST',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({ texto, idUsuario:Number(idUsuario)})
        })
        const data = await publicar.json();
        setPublicacion([...publicacion, data]);
        setTexto("");
        
        alert('Foro publicado')
        console.log("publicacion",data)
      }
    catch{
          alert('error al publicar');
         }
  }

  const GuardarComentario = async ( idPublicacion) =>{
    try{
        const idUsuario = localStorage.getItem("idUsuario");

        const respuesta = await fetch('http://localhost:3000/Comentario/Crear',{
            method:'POST',
            headers:{'Content-Type': 'application/json'},
            body: JSON.stringify({ texto:textoComentario, idUsuario:Number(idUsuario),idPublicacion})
        })
        const data = await respuesta.json();
        const nuevoComentarioFormateado = {
          ...data, 
          fechaPublicacion: new Date().toISOString(), 
          idUsuario: {
            nombre: nombreUsuario, 
            apellido: apellidoUsuario
          },
          idPublicacion: { idPublicacion: idPublicacion } 
        };
        setComentario([...comentario, nuevoComentarioFormateado]);
        setTextoComentario("");
    }
    catch{
      alert('error al publicar comentario');
    }
    
  }

  const GuardarLike =async (idPublicacion,tipo) =>{
    
    try{
      const puntaje = await fetch(`http://localhost:3000/Publicacion/${idPublicacion}`,{
        method:'PUT',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({tipo})
      })
        const data = await puntaje.json(); 
        

        setPublicacion((prev) =>
        prev.map((p) =>
        p.idPublicacion === idPublicacion ? { ...p, like: data.like,dislike : data.dislike } : p
        )
    );

    }catch (error){
      alert('error al dar like',error)

    }
  }
  return (
    <>
      <div className='fondoForo'>
        <div className='primero'>
          <TextareaAutosize
            aria-label="Comentar"
            placeholder="Escribe tu publicación..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />
          <Button variant="contained" onClick={GuardarPublicacion}>Publicar</Button>
        </div>

        <div className='segundo'>
          {publicacion.map(p => (
            <div className='foro' key={p.idPublicacion}>
              <p className='fecha'>
                {new Date(p.fechaPublicacion).toLocaleString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
                })}
              </p>

              <div className='text-publicado'>
                <strong>{p.idUsuario.nombre} {p.idUsuario.apellido}</strong>
                <p>{p.texto}</p>
              </div>

              <div className='puntaje'>
                <ThumbUpIcon onClick={() => GuardarLike(p.idPublicacion, "like")}/>
                <p>{p.like}</p>
                <ThumbDownAltIcon onClick = {() => GuardarLike(p.idPublicacion, "dislike")}/>
                <p>{p.dislike}</p>
              </div>

              <div className='comentario'>
                <TextareaAutosize placeholder="Comentar..." value={textoComentario} onChange={(e) => setTextoComentario(e.target.value)} 
                />
              </div>
              <Button variant="contained" onClick={() => GuardarComentario(p.idPublicacion)} >Publicar Comentario</Button>

              <div className='contenedor-lista-comentarios'>
                <p>Comentarios:</p>
               {comentario
                .filter(c => Number(c.idPublicacion.idPublicacion) ===  Number(p.idPublicacion)) 
                .map(c => (
                  <div key={c.idComentario} className='celda'>
                    <div className='formato'>
                        <strong>{c.idUsuario.nombre} {c.idUsuario.apellido}    </strong>
                      <p>
                        {new Date(c.fechaPublicacion).toLocaleString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit"
                        })}
                      </p>
                    </div>
                    <div className='texto-comentario'>
                      <p>{c.texto}</p>
                    </div>
                    
                    

                  </div>
                ))}
                
              </div>
            </div>
          ))}
        </div>
      </div>

    
    
    </>
  )
}


