import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ComentarioEntity } from "./entity/comentario.entity";
import { promises } from "dns";
import { ComentarioDto } from "./dto/comentario.dto";
import { UsuarioEntity } from "src/usuario/Entity/usuario.Entity";
import { PublicacionEntity } from "src/publicacion/entity/publicacion.Entity";
import { error } from "console";

@Injectable()
export class ComentarioService {
    
    constructor(
        @InjectRepository(ComentarioEntity)
        private readonly ComentarioRepositorio :Repository<ComentarioEntity>){

    }
    async findAll():Promise<ComentarioEntity[]>{
        try{
            return await this.ComentarioRepositorio.find()

        }catch (error){
            console.error('Error al traer comentario',error)
            throw error
        }
    }
    async create(comentarioDto:ComentarioDto):Promise<ComentarioEntity>{

            const nuevo =new ComentarioEntity();

            const publicacion = new PublicacionEntity();
            
            publicacion.idPublicacion = comentarioDto.idPublicacion;
            nuevo.idPublicacion = publicacion;

            const user = new UsuarioEntity();
            user.id = comentarioDto.idUsuario;
            nuevo.idUsuario = user;

            nuevo.like = comentarioDto.like;
            nuevo.dislike = comentarioDto.dislike;
            nuevo.texto = comentarioDto.texto;
            nuevo.fechaPublicacion = new Date();
            
            return await this.ComentarioRepositorio.save(nuevo);
            
    }
    async update(idComentario:number,comentarioDto:ComentarioDto):Promise<ComentarioEntity>{
        const actualizar = await this.ComentarioRepositorio.findOneBy({idComentario});

        if(!actualizar){
            throw error(`comentario id ${idComentario} no encontrada`)
        }
        actualizar.idComentario = comentarioDto.idComentario;
        const publicacion = new PublicacionEntity();
        publicacion.idPublicacion = comentarioDto.idPublicacion
        actualizar.idPublicacion = publicacion;

        const usuario = new UsuarioEntity();
        usuario.id = comentarioDto.idUsuario;
        actualizar.idUsuario = usuario;

        actualizar.like = comentarioDto.like;
        actualizar.dislike = comentarioDto.dislike;
        actualizar.texto = comentarioDto.texto;

        return await this.ComentarioRepositorio.save(actualizar)
    }

    
    async delete(idComentario:number):Promise<any>{
        return await this.ComentarioRepositorio.delete({idComentario})
    }
    
}