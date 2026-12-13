import { TareaProgamacion } from "./tareaProgramacion";

const t = new TareaProgamacion("Armar la app", "1.0", "en-progreso", new Date());
console.log(t.resumen());
console.log(t.mostrarTitulo());