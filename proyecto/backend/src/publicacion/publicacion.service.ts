import  {Injectable}  from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PublicacionEntity } from "./entity/publicacion.Entity";
import { PublicacionDto } from "./dto/publicacion.dto";
import { UsuarioEntity } from "src/usuario/Entity/usuario.Entity";
import { error } from "console";

@Injectable()
export class PublicacionService{
    constructor(
        @InjectRepository(PublicacionEntity)
        private readonly publicacionRepositorio:Repository<PublicacionEntity>
    ){}

    async findAll():Promise<PublicacionEntity[]>{
        try{
            return await this.publicacionRepositorio.find()

        }catch(error){
            console.error("error al traer publicacion.services",error);
            throw error
        }

    }
    async create(publicacionDto:PublicacionDto): Promise<PublicacionEntity>{
        const nuevo= new PublicacionEntity();
        
        const usuario=new UsuarioEntity();
        usuario.id = publicacionDto.idUsuario;
        nuevo.idUsuario =usuario;
        nuevo.texto = publicacionDto.texto;
        nuevo.fechaPublicacion = new Date();
        return await this.publicacionRepositorio.save(nuevo);

    }
    async update(idPublicacion:number,publicacionDto:PublicacionDto):  Promise<PublicacionEntity>{
        const actualizar = await this.publicacionRepositorio.findOneBy({idPublicacion})
        
        if(!actualizar){
            throw new Error(`publicacion de id ${idPublicacion} no encontrado`);
        }
        
        
        if(publicacionDto.texto){
            actualizar.texto = publicacionDto.texto;
        }
        
        if(publicacionDto.tipo === 'like'){
            actualizar.like= actualizar.like === 1 ? 0 : 1;
        }
        if(publicacionDto.tipo ==='dislike'){
            actualizar.dislike =actualizar.dislike === 1 ? 0: 1;
        }
        
        if(publicacionDto.texto){
            actualizar.fechaPublicacion = new Date();
        }
        
        
        return await this.publicacionRepositorio.save(actualizar);
    }
    async delete(idPublicacion:number): Promise<any>{
        
        return await this.publicacionRepositorio.delete(idPublicacion);
    }
    
}