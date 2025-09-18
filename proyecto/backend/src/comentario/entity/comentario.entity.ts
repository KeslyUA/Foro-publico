import { PublicacionEntity } from "src/publicacion/entity/publicacion.Entity";
import { UsuarioEntity } from "src/usuario/Entity/usuario.Entity";
import { Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn } from "typeorm";

@Entity('comentario')
export class ComentarioEntity{
    @PrimaryGeneratedColumn()
    idComentario:number;
    @ManyToOne(()=>UsuarioEntity,{eager:true})
    @JoinColumn({name:"idUsuario"})
    idUsuario:UsuarioEntity;
    @ManyToOne(()=>PublicacionEntity,{eager:true})
    @JoinColumn({name:"idPublicacion"})
    idPublicacion:PublicacionEntity;
    @Column()
    like:number;
    @Column()
    dislike:number;
    @Column()
    texto:string;
    @Column()
    fechaPublicacion:Date;

}