import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioEntity } from './usuario/Entity/usuario.Entity';
import { UsuarioController } from './usuario/usuario.controller';
import { UsuarioService } from './usuario/usuario.service';
import { PublicacionEntity } from './publicacion/entity/publicacion.Entity';
import { PublicacionController } from './publicacion/publicacion.controller';
import { PublicacionService } from './publicacion/publicacion.service';
import { correoController } from './correo/correo.controller';
import { CorreoService } from './correo/correo.service';
import { ComentarioController } from './comentario/comentario.controller';
import { ComentarioService } from './comentario/comentario.service';
import { ComentarioEntity } from './comentario/entity/comentario.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'Bodega',
      entities: [UsuarioEntity,PublicacionEntity,ComentarioEntity],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([UsuarioEntity,PublicacionEntity,ComentarioEntity])
  ],
  controllers: [
    UsuarioController,
    PublicacionController,
    correoController,
    ComentarioController
  ],
  providers: [
    UsuarioService,
    PublicacionService,
    CorreoService,
    ComentarioService
  ],
})
export class AppModule {}
