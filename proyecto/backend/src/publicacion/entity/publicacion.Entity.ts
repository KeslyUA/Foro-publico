
import { UsuarioEntity } from "src/usuario/Entity/usuario.Entity";
import { Entity,PrimaryGeneratedColumn,Column,ManyToOne, JoinColumn} from "typeorm"
@Entity('publicacion')
export class PublicacionEntity{
@PrimaryGeneratedColumn()
idPublicacion:number;
@ManyToOne(()=>UsuarioEntity,{eager:true})
@JoinColumn({name:"idUsuario"})
idUsuario:UsuarioEntity;
@Column()
fechaPublicacion:Date;
@Column()
like:number;
@Column()
dislike:number;
@Column()
texto:string;
}