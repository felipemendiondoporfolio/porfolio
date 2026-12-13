export type Progreso = 'en-progreso' | 'finalizada' | 'actualizada' | 'descartada';

export function siguientesProgresos(status: Progreso): Progreso[] {
  switch (status) {
    case 'en-progreso':
      return ['finalizada', 'descartada'];
    case 'finalizada':
      return ['actualizada'];
    case 'actualizada':
      return ['descartada'];
    case 'descartada':
      return ['en-progreso'];
    default:
      const check: never = status;
      return check;
  }
}