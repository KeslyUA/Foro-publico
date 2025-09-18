import { Controller ,Get,Post,Put,Delete,Res,HttpStatus, Body, Param} from "@nestjs/common";
import { PublicacionService } from "./publicacion.service";
import { response } from "express";
import { PublicacionDto } from "./dto/publicacion.dto";

@Controller('Publicacion')
export class PublicacionController{
    constructor(private publicacionService:PublicacionService){

    }
    @Get('Lista')
    findAll(@Res() response){
        this.publicacionService.findAll()
        .then(publicaciones=>{
            response.status(HttpStatus.OK).json(publicaciones);
        })
        .catch(() => {response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer publicaciones"})
    });

    }

    @Post('Crear')
    create(@Body() publicacionDto:PublicacionDto,@Res() response){
        this.publicacionService.create(publicacionDto)
        .then(
            publicacionPost => {response.status(HttpStatus.OK).json(publicacionPost)}
        )
        .catch(
            () => {response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer publicacion guardada "})}
        );

    }

    @Put(':idPublicacion')
    update(@Body() publicacionDto:PublicacionDto,@Res() response){
        this.publicacionService.update(publicacionDto.idPublicacion,publicacionDto)
        .then(
            publicacionUpdate => {response.status(HttpStatus.OK).json(publicacionUpdate)}
        )
        .catch(
           () => {response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer puSblicacion actualizada"})
        }
        );
    }

    @Delete(':idPublicacion')
    delete(@Param('idPublicacion') idPublicacion,@Res() response ){
        this.publicacionService.delete(idPublicacion)
        .then(
            publicacionDelete => {response.status(HttpStatus.OK).json(publicacionDelete)}
        )
        .catch(
           () => {response.status(HttpStatus.FORBIDDEN).json({mensaje:"error en la eliminacion de publicacion"})}
        );
    }


}