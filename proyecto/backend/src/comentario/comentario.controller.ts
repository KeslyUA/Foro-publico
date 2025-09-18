import { Controller,Get,Post,Put,Delete, Res, HttpStatus, Body, Param } from "@nestjs/common";
import { ComentarioService } from "./comentario.service";
import { ComentarioDto } from "./dto/comentario.dto";
import { response } from "express";


@Controller('Comentario')
export class ComentarioController{
    constructor(private comentarioService:ComentarioService){}

    @Get('Lista')
    findAll(@Res() response){
        this.comentarioService.findAll()
        .then(
            comentario =>{response.status(HttpStatus.OK).json(comentario)} 
        )
        .catch(
                ()=>{response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer comentario"})}
        )
    }

    @Post('Crear')
    create(@Body() ComentarioDto:ComentarioDto, @Res() response){
        this.comentarioService.create(ComentarioDto)
        .then(
            comentarioCreate =>{response.status(HttpStatus.OK).json(comentarioCreate)} 
        )
        .catch(
            ()=>{response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer comentario creado"})}
        )
    }

    @Put(':idPublicacion')
    update(@Body() comentarioDto:ComentarioDto,@Res() response){
        this.comentarioService.update(comentarioDto.idComentario,comentarioDto)
        .then(
            comentarioUpdate =>{response.status(HttpStatus.OK).json(comentarioUpdate)} 
        )
        .catch(
                ()=>{response.status(HttpStatus.FORBIDDEN).json({mensaje:"error al traer comentario actualizado"})}
        )

    }

    @Delete(':idPublicacion')
    delete(@Param('idComentario') idComentario,@Res() response){
        this.comentarioService.delete(idComentario)
        .then(
            comentarioDelete =>{response.status(HttpStatus.OK).json(comentarioDelete)} 
        )
        .catch(
                ()=>{response.status(HttpStatus.FORBIDDEN).json({mensaje:"error en la eliminacion del comentario"})}
        )
    }

}