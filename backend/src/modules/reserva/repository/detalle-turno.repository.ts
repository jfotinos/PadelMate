// src/modules/reserva/repository/detalle-turno.repository.ts
import { Injectable, InternalServerErrorException, NotFoundException, BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DetalleTurno, EstadoDetalle } from '../entities/reserva.entity';


@Injectable()
export class DetalleTurnoRepository {
  constructor(
    @InjectRepository(DetalleTurno)
    private readonly detalleRepo: Repository<DetalleTurno>,
  ) { }

  async findAll(): Promise<DetalleTurno[]> {
    try {
      return await this.detalleRepo.find({ relations: ['turno', 'jugador'] });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener detalles de turno');
    }
  }

  async findOneById(id: number): Promise<DetalleTurno> {
    try {
      const detalle = await this.detalleRepo.findOne({ where: { id }, relations: ['turno', 'jugador'] });
      if (!detalle) throw new NotFoundException(`No se encontró el detalle con ID ${id}`);
      return detalle;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el detalle');
    }
  }

  async findByTurnoId(idTurno: number): Promise<DetalleTurno[]> {
    try {
      return await this.detalleRepo.find({
        where: { idTurno },
        relations: ['jugador'],
        order: { fechaSolicitud: 'ASC' }
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener detalles por turno');
    }
  }

  async findByJugadorId(idJugador: number): Promise<DetalleTurno[]> {
    try {
      return await this.detalleRepo.find({
        where: { idJugador },
        relations: ['turno', 'turno.jugador', 'turno.club', 'turno.cancha', 'turno.cancha.club'],
        order: { fechaSolicitud: 'DESC' }
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener detalles por jugador');
    }
  }

  async countSeleccionadosByTurno(idTurno: number): Promise<number> {
    try {
      return await this.detalleRepo.count({
        where: { idTurno, estado: EstadoDetalle.SELECCIONADO }
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al contar seleccionados');
    }
  }

  async existeJugadorEnTurno(idTurno: number, idJugador: number): Promise<boolean> {
    try {
      const count = await this.detalleRepo.count({ where: { idTurno, idJugador } });
      return count > 0;
    } catch (error) {
      throw new InternalServerErrorException('Error al verificar jugador en turno');
    }
  }

  async create(data: Partial<DetalleTurno>): Promise<DetalleTurno> {
    try {
      // Verificar si el jugador ya solicitó unirse a este turno
      const existe = await this.existeJugadorEnTurno(data.idTurno!, data.idJugador!);
      if (existe) {
        throw new BadRequestException('El jugador ya ha solicitado unirse a este turno');
      }
      const detalle = this.detalleRepo.create(data);
      return await this.detalleRepo.save(detalle);
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Error al crear el detalle de turno');
    }
  }

  async updateEstado(id: number, estado: EstadoDetalle): Promise<DetalleTurno> {
    try {
      const detalle = await this.findOneById(id);
      detalle.estado = estado;
      return await this.detalleRepo.save(detalle);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al actualizar el estado');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.detalleRepo.delete(id);
      if (result.affected === 0) throw new NotFoundException(`No se encontró el detalle con ID ${id}`);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el detalle');
    }
  }

  async createDetalle({
    id_turno,
    id_jugador,
    fecha_solicitud,
    estado,
  }: {
    id_turno: number;
    id_jugador: number;
    fecha_solicitud?: Date;
    estado?: EstadoDetalle;
  }): Promise<DetalleTurno> {
    try {
      // Verificar si el jugador ya solicitó unirse a este turno
      const existe = await this.existeJugadorEnTurno(id_turno, id_jugador);
      if (existe) {
        throw new BadRequestException('El jugador ya ha solicitado unirse a este turno');
      }

      // Crear instancia en memoria con valores por defecto si faltan
      const detalle = this.detalleRepo.create({
        idTurno: id_turno,
        idJugador: id_jugador,
        fechaSolicitud: fecha_solicitud ?? new Date(),
        estado: estado ?? EstadoDetalle.DISPONIBLE,
      });

      // Guardar en base de datos
      return await this.detalleRepo.save(detalle);
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Error al crear el detalle de turno');
    }
  }


}
