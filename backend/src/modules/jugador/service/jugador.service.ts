import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { JugadorRepository } from '../repository/jugador.repository';
import { Jugador } from '../entities/jugador.entity';
import { ResponseJugadorDto, CreateJugadorDto } from '../dto/jugador.dto';

@Injectable()
export class JugadorService {
  constructor(private readonly jugadorRepository: JugadorRepository) { }

  async findAll(): Promise<ResponseJugadorDto[]> {
    try {
      const jugadores = await this.jugadorRepository.findAll();
      return jugadores.map(ResponseJugadorDto.fromEntity);
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los jugadores');
    }
  }

  async findOneById(id: number): Promise<ResponseJugadorDto> {
    const jugador = await this.jugadorRepository.findByUsuarioId(id);
    if (!jugador) throw new NotFoundException(`No se encontró jugador con ID ${id}`);
    return ResponseJugadorDto.fromEntity(jugador);
  }

  async findByUsuarioId(idUsuario: number): Promise<ResponseJugadorDto> {
    const jugador = await this.jugadorRepository.findByUsuarioId(idUsuario);
    if (!jugador) throw new NotFoundException(`No se encontró jugador asociado al usuario con ID ${idUsuario}`);
    return jugador;
  }

  async create(data: Partial<Jugador>): Promise<ResponseJugadorDto> {
    try {
      const nuevoJugador = await this.jugadorRepository.createJugador(data);
      return ResponseJugadorDto.fromEntity(nuevoJugador);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el jugador');
    }
  }

  async updateJugador(id: number, updateData: Partial<Jugador>): Promise<ResponseJugadorDto> {
    try {
      const updatedJugador = await this.jugadorRepository.updateJugador(id, updateData);
      return ResponseJugadorDto.fromEntity(updatedJugador);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al actualizar el jugador');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      await this.jugadorRepository.deleteJugador(id);
    } catch (error) {
      throw new InternalServerErrorException('Error al eliminar el jugador');
    }
  }
}
