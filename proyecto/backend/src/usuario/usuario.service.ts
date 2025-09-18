import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsuarioEntity } from "./Entity/usuario.Entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { UsuarioDto } from "./dto/usuario.dto";
import { CorreoService } from "src/correo/correo.service";

@Injectable()
export class UsuarioService{
    constructor(
        @InjectRepository(UsuarioEntity)
        private readonly usuarioRepository: Repository<UsuarioEntity>,
        private readonly correoService: CorreoService

    ){}
    
    async findAll(): Promise<UsuarioEntity[]>{
        try {
            return await this.usuarioRepository.find();
        } 
        catch (error) {
            console.error('Error en usuarioService.findAll:', error);
            throw error;
        }
    }

    async create(nuevoUsuario:UsuarioDto): Promise<UsuarioEntity>{
        const nuevo = new UsuarioEntity();
        nuevo.nombre = nuevoUsuario.nombre;
        nuevo.apellido = nuevoUsuario.apellido;
        nuevo.correo = nuevoUsuario.correo;
        nuevo.contraseña = nuevoUsuario.contraseña;
        nuevo.confirmado = false;
        const usuarioGuardado = await this.usuarioRepository.save(nuevo);

        await this.correoService.enviarConfirmacion(
            usuarioGuardado.correo,
            usuarioGuardado.nombre
        );

        return usuarioGuardado;
  
    }
    async update(id:number,actualizarUsuario:UsuarioDto): Promise<UsuarioEntity>{
         const actualizar = await this.usuarioRepository.findOneBy({id});
         if (!actualizar){
            throw new Error(`usuario con id ${id} no encontrado`);
         }
            actualizar.nombre = actualizarUsuario.nombre;
            actualizar.apellido = actualizarUsuario.apellido;
            actualizar.correo = actualizarUsuario.correo;
            actualizar.contraseña = actualizarUsuario.contraseña;
            return await this.usuarioRepository.save(actualizar);
    }

    async delete(id:number): Promise<any>{
        return await this.usuarioRepository.delete(id);
    }
    async login(logeoUsuario: UsuarioDto):Promise<any>{
        const {correo,contraseña} =logeoUsuario;
        const usuario =await this.usuarioRepository.findOneBy({correo});
        if(!usuario){
            throw new UnauthorizedException('usuario no encontrado')
        }
        if (usuario.contraseña !== contraseña) {
        throw new UnauthorizedException('Contraseña incorrecta');
        }
        if(!usuario.confirmado){
            throw new UnauthorizedException('No confirmaste la autentificación,tu cuenta aun no puede logearse!!')
        }
         return usuario;
    }
    async confirmarCuenta(correo: string): Promise<UsuarioEntity> {
        const usuario = await this.usuarioRepository.findOneBy({ correo });
        

        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }

        usuario.confirmado = true; 

        return await this.usuarioRepository.save(usuario); 
    }

    
}