import { UpdateClubDto } from "./update-club.dto";
import { UpdateJugadorDto } from "./update-jugador.dto";
export type UpdateProfileDto = UpdateJugadorDto & UpdateClubDto;