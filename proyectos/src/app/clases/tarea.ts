import { Progreso } from "./progreso";

export abstract class Tarea {
  constructor(
    public titulo: string,
    public version: string,
    public progreso: Progreso, 
    public fecha: Date) {}

  // Método abstracto: no tiene cuerpo, las hijas están obligadas a implementarlo
  abstract resumen(): string;

  // Método normal: lo heredan todas las hijas tal cual
  mostrarTitulo(): string {
    return `Título: ${this.titulo}`;
  }
  mostrarVersion(): string {
    return `Version: ${this.version}`;
  }
  mostrarProgreso(): string {
    return `Progreso: ${this.progreso}`;
  }
  mostrarFecha(): string {
    return `Fecha: ${this.fecha}`;
  }
}