export class PublicacionDto{
    readonly idPublicacion:number;
    readonly idUsuario:number;
    readonly fechaPublicacion:Date;
    readonly tipo:'like' | 'dislike'; 
    readonly texto:string;
}