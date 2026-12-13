import { Tarea } from "./tarea";

export class TareaProgamacion extends Tarea {
  resumen(): string {
    return `${this.titulo} (${this.progreso})`;
  }
}