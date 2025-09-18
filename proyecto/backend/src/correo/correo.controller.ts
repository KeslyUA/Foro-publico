import { Controller,Post,Body } from "@nestjs/common";
import { CorreoService } from "./correo.service";


@Controller('Correo')
export class correoController{
    constructor(private readonly correoService:CorreoService){}
    
    @Post('Enviar')
    async enviarCorreo( @Body('correo') correo:string,@Body('nombre') nombre:string){
        return this.correoService.enviarConfirmacion(correo,nombre);
    }
}