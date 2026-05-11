import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  imports: [FormsModule, CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  nproducto:string="";
  categoria:string="";
  precio:number=0;
  cantidad:number=0;
  pLista:any[]=[];
  guardar(){
    const nuevaLis={
      nproducto:this.nproducto,
      categoria:this.categoria,
      precio:this.precio,
      cantidad:this.cantidad
    }
    this.pLista.push(nuevaLis)
    console.log(this.pLista)
  }
  cancelar(){
    this.nproducto="";
  }
}
