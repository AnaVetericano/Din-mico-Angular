import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursos',
  imports: [ FormsModule, CommonModule],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos {
  ncurso:string="";
  instructor:string="";
  duracion:number=0;
  jornada:string="";
  cLista:any[]=[];
  guardar(){
    const nuevoCurso={
      ncurso:this.ncurso,
      instructor:this.instructor,
      duracion:this.duracion,
      jornada:this.jornada
    }
    this.cLista.push(nuevoCurso)
    console.log(this.cLista)
  }
  cancelar(){
    this.ncurso="";
  }

}
