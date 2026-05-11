import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estudiantes',
  imports: [FormsModule, CommonModule],
  templateUrl: './estudiantes.html',
  styleUrl: './estudiantes.css',
})
export class Estudiantes {
  nombre:string="";
  apellido:string="";
  edad:number=0;
  programa="";
  eLista:any[]=[];
  guardar(){
    const nuevoE={
      nombre:this.nombre,
      apellido:this.apellido,
      edad:this.edad,
      programa:this.programa
    }
    this.eLista.push(nuevoE)
    console.log(this.eLista)
  }
  cancelar(){
    this.nombre="";
  }
}
