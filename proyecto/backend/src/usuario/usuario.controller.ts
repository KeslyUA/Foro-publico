import { Controller,Get,Post,Put,Delete, Body, Res, HttpStatus, Param,Session, HttpException } from "@nestjs/common";
import { UsuarioDto } from "./dto/usuario.dto";
import { UsuarioService } from "./usuario.service";


@Controller('Usuario')
export class UsuarioController{
    constructor ( private usuarioService:UsuarioService){

    }
    @Get('Lista')
    findAll( @Res() response){
        this.usuarioService.findAll().then(
            usuarios => {response.status(HttpStatus.OK).json(usuarios);
        })
        .catch(()=>{response.status(HttpStatus.FORBIDDEN).json({mensaje:'error en la consulta de usuarios'}) 
        });
    }
    
    @Post('Crear')
    create(@Body() usuarioDto:UsuarioDto,@Res() response ){
        this.usuarioService.create(usuarioDto)
        .then(
            mensaje =>{response.status(HttpStatus.CREATED).json(mensaje);
        })
        .catch(()=>{
             response.status(HttpStatus.FORBIDDEN).json({mensaje:'error en la creacion del usuario'})
  
        });
    }
    @Put(':id')
    update(@Body() actualizarUsuario:UsuarioDto,@Res() response){
        this.usuarioService.update(actualizarUsuario.id,actualizarUsuario)
        .then(mensajeActualizar =>{
            response.status(HttpStatus.OK).json(mensajeActualizar);
        })
        .catch(()=>{
            response.status(HttpStatus.FORBIDDEN).json({mensaje:'error en la actualizacion del usuario'})
        });
    }
    @Delete(':id')
    delete(@Param('id') idUsuario,@Res() response){
        this.usuarioService.delete(idUsuario)
        .then(
            mesajeEliminar => {response.status(HttpStatus.OK).json(mesajeEliminar);}
        ).catch(()=>{
            response.status(HttpStatus.FORBIDDEN).json({mensaje:'error en la eliminacion del usuario'}) ;
        });
    
    }
    @Post('Login')
    login(@Body() usuarioDto: UsuarioDto, @Res() response, @Session() session: Record<string, any>) {
            this.usuarioService.login(usuarioDto)
        .then(usuario => {
            session.usuario = usuario;
            response.status(HttpStatus.OK).json({ mensaje: 'Sesión exitosa', usuario });
        })
        .catch(error => {
            response.status(HttpStatus.UNAUTHORIZED).json({ mensaje: error.message });
        }); 
    }
    @Get('Confirmar/:correo')
        async confirmarCuenta(@Param('correo') correo: string, @Res() res) {
        try {
            await this.usuarioService.confirmarCuenta(correo);
            const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5174';
            return res.redirect(frontendUrl);
            } catch (error) {
            return res.status(HttpStatus.BAD_REQUEST).json({ mensaje: error.message });
        }
}




}