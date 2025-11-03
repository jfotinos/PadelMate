import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Turno } from '../entity/turno.entity';
import { TipoTurno } from '../entity/turno.entity';
import { ResponseGetTurnosDto, QueryTurnoDto } from '../dto/turno.dto';

@Injectable()
export class TurnoRepository {
  constructor(
    @InjectRepository(Turno)
    private readonly turnoRepository: Repository<Turno>,
  ) { }

  async findAll(): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find();
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos');
    }
  }

  async findOneById(id: number): Promise<Turno> {
    try {
      const turno = await this.turnoRepository.findOne({
        where: { id },
        relations: ['cancha', 'detalles'],
      });

      if (!turno) {
        throw new NotFoundException(`No se encontró el turno con ID ${id}`);
      }

      return turno;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el turno por ID');
    }
  }

  async findByCanchaAndFecha(
    idCancha: number,
    fecha: string,
  ): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: { idCancha, fecha },
        relations: ['cancha', 'detalles'],
      });
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener los turnos por cancha y fecha',
      );
    }
  }

  async findByTipo(tipo: TipoTurno): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: { tipo },
        relations: ['cancha', 'cancha.club', 'detalles', 'detalles.jugador'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos por tipo');
    }
  }

  async create(data: Partial<Turno>): Promise<Turno> {
    try {
      const newTurno = this.turnoRepository.create(data);
      return await this.turnoRepository.save(newTurno);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el turno');
    }
  }

  async save(turno: Turno): Promise<Turno> {
    try {
      return await this.turnoRepository.save(turno);
    } catch (error) {
      throw new InternalServerErrorException('Error al guardar el turno');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.turnoRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró el turno con ID ${id} para eliminar`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el turno');
    }
  }

  async getTurnos(idClub: number, fecha: string): Promise<ResponseGetTurnosDto[]> {
    try {
      const query = `
      WITH RECURSIVE turnos AS (
        -- Turnos iniciales según el horario de cada cancha
        SELECT 
            hc.id_club,
            c.id_cancha,
            DATE(?) AS fecha,
            hc.dia_semana,
            hc.hora_inicio,
            ADDTIME(hc.hora_inicio, SEC_TO_TIME(hc.duracion_turno * 60)) AS hora_fin,
            hc.duracion_turno,
            'Disponible' AS estado
        FROM Horario_Club hc
        JOIN Cancha c ON c.id_club = hc.id_club
        WHERE hc.id_club = ?
          AND hc.dia_semana = CASE DAYOFWEEK(?)
                                WHEN 1 THEN 'Domingo'
                                WHEN 2 THEN 'Lunes'
                                WHEN 3 THEN 'Martes'
                                WHEN 4 THEN 'Miércoles'
                                WHEN 5 THEN 'Jueves'
                                WHEN 6 THEN 'Viernes'
                                WHEN 7 THEN 'Sábado'
                              END

        UNION ALL

        -- Turnos siguientes
        SELECT
            t.id_club,
            t.id_cancha,
            t.fecha,
            t.dia_semana,
            t.hora_fin AS hora_inicio,
            ADDTIME(t.hora_fin, SEC_TO_TIME(t.duracion_turno * 60)) AS hora_fin,
            t.duracion_turno,
            t.estado
        FROM turnos t
        WHERE ADDTIME(t.hora_fin, SEC_TO_TIME(t.duracion_turno * 60)) <= (
            SELECT hc.hora_fin
            FROM Horario_Club hc
            WHERE hc.id_club = t.id_club
              AND hc.dia_semana = t.dia_semana
        )
      ),

      disponibles AS (
          SELECT id_club, id_cancha, fecha, hora_inicio, hora_fin, estado
          FROM turnos td
          WHERE NOT EXISTS (
              SELECT 1
              FROM Turno t
              WHERE t.id_cancha = td.id_cancha
                AND t.fecha = td.fecha
                AND t.hora_inicio = td.hora_inicio
          )
      ),

      reservados AS (
          SELECT 
              c.id_club,
              t.id_cancha,
              t.fecha,
              t.hora_inicio,
              t.hora_fin,
              'Reservado' AS estado
          FROM Turno t
          INNER JOIN Cancha c ON t.id_cancha = c.id_cancha
          WHERE c.id_club = ?
            AND t.fecha = DATE(?)
      )

      SELECT * FROM disponibles
      UNION ALL
      SELECT * FROM reservados
      ORDER BY id_cancha, hora_inicio;
    `;
      const rs = await this.turnoRepository.query(query, [fecha, idClub, fecha, idClub, fecha]);

      // Formatear fecha a 'YYYY-MM-DD'
      const formatted = rs.map(r => ({
        id_club: r.id_club,
        id_cancha: r.id_cancha,
        fecha: r.fecha.toISOString().split('T')[0],
        hora_inicio: r.hora_inicio,
        hora_fin: r.hora_fin,
        estado: r.estado,
      }));

      // console.log(formatted);
      return formatted;

    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Error al obtener los turnos por club y fecha');
    }
  }


  async findByClubId(clubId: number): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: {
          cancha: {
            club: { id: clubId },
          },
        },
        relations: ['cancha', 'cancha.club', 'detalles', 'detalles.jugador'],
        order: {
          fecha: 'DESC',
          horaInicio: 'DESC',
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos por club');
    }
  }

  async findTurnosCerradosByUsuario(idUsuario: number): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: {
          idUsuario: idUsuario,
          tipo: TipoTurno.CERRADO,
        },
        relations: ['cancha', 'cancha.club'],
        order: {
          fecha: 'DESC',
          horaInicio: 'DESC',
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos cerrados del usuario');
    }
  }

  async findTurnosPropiosByUsuario(idUsuario: number): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: {
          idUsuario: idUsuario,
        },
        relations: ['cancha', 'cancha.club', 'jugador'],
        order: {
          fecha: 'DESC',
          horaInicio: 'DESC',
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos propios del usuario');
    }
  }

  async findTurnoByClub(clubId: number): Promise<Turno[]> {
    try {
      return await this.turnoRepository
        .createQueryBuilder('t')
        .innerJoinAndSelect('t.cancha', 'c')
        .innerJoinAndSelect('c.club', 'cl')
        .leftJoinAndSelect('t.detalles', 'd')
        .leftJoinAndSelect('d.jugador', 'j')
        .where('cl.id = :clubId', { clubId })
        .orderBy('t.fecha', 'DESC')
        .addOrderBy('t.horaInicio', 'DESC')
        .getMany();
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos por club');
    }
  }

  async getTurnoByFiltro(
    dto: QueryTurnoDto,
  ): Promise<{ turnos: Turno[]; total: number }> {
    const { idClub, fecha, idCancha, page = 1, limit = 10 } = dto;

    try {
      const query = this.turnoRepository
        .createQueryBuilder('t')
        .innerJoinAndSelect('t.cancha', 'c')
        .innerJoinAndSelect('c.club', 'cl')
        .leftJoinAndSelect('t.detalles', 'd')
        .leftJoinAndSelect('d.jugador', 'j')
        .where('cl.id = :clubId', { clubId: idClub });

      if (fecha) {
        query.andWhere('t.fecha = :fecha', { fecha });
      }

      if (idCancha) {
        query.andWhere('t.idCancha = :idCancha', { idCancha });
      }
      query
        .orderBy('t.fecha', 'DESC')
        .addOrderBy('t.horaInicio', 'ASC')
        .skip((page - 1) * limit)
        .take(limit);

      const [turnos, total] = await query.getManyAndCount();
      return { turnos, total };

    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Error al buscar los turnos');
    }
  }
}