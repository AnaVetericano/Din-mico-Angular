import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cursos } from "./cursos/cursos";
import { Estudiantes } from "./estudiantes/estudiantes";
import { Productos } from "./productos/productos";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cursos, Estudiantes, Productos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dinamiangular');
}
