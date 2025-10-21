export interface HorarioClubInterface {
  idHorario?: number;
  idClub: number;
  diaSemana: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';
  horaInicio: string;
  horaFin: string;
  duracionTurno: number;
  tipoTurno: 'cerrado' | 'abierto';

}
