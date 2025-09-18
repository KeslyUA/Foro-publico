
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('usuario')
export class UsuarioEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nombre:string;
    
    @Column()
    apellido:string;
    @Column()
    correo:string;
    @Column()
    contraseña:string;
    @Column({ default: false })
    confirmado: boolean;

}