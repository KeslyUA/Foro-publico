import { Injectable } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import * as dotenv from "dotenv";

dotenv.config();
@Injectable()

export class CorreoService{
    private transportar;

    constructor(){
        this.transportar = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
            user: process.env.EMAIL_USER,

            pass: process.env.EMAIL_PASS,
            
        },
        tls: {
        rejectUnauthorized: false, 
        },
    });console.log('Usuario:', process.env.EMAIL_USER);
console.log('Pass:', process.env.EMAIL_PASS ? 'Cargada' : 'No cargada');

    }
    async enviarConfirmacion(correo: string, nombre: string) {
    const url = `http://localhost:3000/Usuario/Confirmar/${correo}`;
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px; background:#2c2c2c; color:white; border-radius: 10px;">
        <h2>Hola ${nombre},</h2>
        <p>Confirma tu cuenta en <b>Proyecto Foro</b>:</p>
        <a href="${url}" 
          style="background:#4CAF50; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
          Confirmar Cuenta
        </a>
      </div>
    `;

    await this.transportar.sendMail({
      from: '"Proyecto Foro" <tu_correo@gmail.com>',
      to: correo,
      subject: "Confirmación de cuenta",
      html,
    });
  }


}