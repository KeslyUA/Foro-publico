export class ComentarioDto{
    readonly idComentario:number;
    readonly idUsuario:number;
    readonly idPublicacion:number;
    readonly like:number;
    readonly dislike:number;
    readonly texto:string;
    readonly fechaPublicacion:Date;
}