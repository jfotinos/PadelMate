import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { TurnoRepository } from '../repository/turno.repository';
import {
  CreateTurnoDto,
  ResponseGetTurnosDto,
  ResponseTurnoDto,
} from '../dto/turno.dto';
import { Turno, TipoTurno } from '../entity/turno.entity';
import { CanchaService } from 'src/modules/cancha/service/cancha.service';
import { UsuarioService } from 'src/modules/usuario/service/usuario.service';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';
import { DetalleTurnoService } from 'src/modules/reserva/service/detalle-turno.service';
import { EstadoDetalle } from 'src/modules/reserva/entities/reserva.entity';
import { JugadorService } from 'src/modules/jugador/service/jugador.service';


@Injectable()
export class TurnoService {
  constructor(
    private readonly turnoRepository: TurnoRepository,
    private readonly canchaService: CanchaService,
    private readonly usuarioService: UsuarioService,
    private readonly detalleTurnoService: DetalleTurnoService,
    private readonly jugadorService: JugadorService,

  ) { }

  /**
   * Obtener todos los turnos
   */
  async getAll(): Promise<Turno[]> {
    return this.turnoRepository.findAll();
  }

  /**
   * Obtener un turno por ID
   */
  async getById(id: number): Promise<Turno> {
    const turno = await this.turnoRepository.findOneById(id);
    if (!turno) {
      throw new NotFoundException('Turno no encontrado');
    }
    return turno;
  }

  /**
   * Obtener turnos por cancha y fecha
   */
  async getByCanchaAndFecha(idCancha: number, fecha: string): Promise<Turno[]> {
    if (!idCancha || !fecha) {
      throw new BadRequestException('Se requieren idCancha y fecha válidos');
    }

    const turnos = await this.turnoRepository.findByCanchaAndFecha(
      idCancha,
      fecha,
    );
    return turnos;
  }

  /**
   * Obtener turnos por tipo (abierto / cerrado)
   * Si es tipo 'abierto', excluye los turnos del usuario autenticado
   */
  async getByTipo(tipo: TipoTurno, userId?: number): Promise<Turno[]> {
    if (!Object.values(TipoTurno).includes(tipo)) {
      throw new BadRequestException(`Tipo de turno inválido: ${tipo}`);
    }
    
    const turnos = await this.turnoRepository.findByTipo(tipo);

    // Si es tipo 'abierto' y se proporciona userId, filtrar turnos propios
    if (tipo === TipoTurno.ABIERTO && userId) {
      return turnos.filter(turno => turno.idUsuario !== userId);
    }

    return turnos;
  }


  /**
   * Eliminar un turno por ID
   */
  async deleteById(id: number): Promise<void> {
    await this.turnoRepository.deleteById(id);
  }

  getTurnos(idClub: number, fecha: string): Promise<ResponseGetTurnosDto[]> {
    return this.turnoRepository.getTurnos(idClub, fecha);
  }

  async getTurnosByClubId(clubId: number): Promise<Turno[]> {
    return this.turnoRepository.findByClubId(clubId);
  }

  async getTurnosCerradosByUsuario(idUsuario: number): Promise<Turno[]> {
    // idUsuario es el ID de Usuario (de JWT token)
    // Uso Usuario.id para obtener el jugador y luego buscar los turnos con Jugador.idUsuario
    const jugador = await this.jugadorService.findByUsuarioId(idUsuario);
    
    if (!jugador) {
      return [];
    }
    
    return this.turnoRepository.findTurnosPropiosByUsuario(jugador.idUsuario);
  }


  async createTurnos(idUsuario: number, dto: CreateTurnoDto): Promise<Turno[]> {
    const user = await this.usuarioService.getUser(idUsuario);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const turnosCreados: Turno[] = [];

    for (const turnoDto of dto.turnos) {
      const { idCancha, fecha, horaInicio, horaFin, tipo, slotsTotal } =
        turnoDto;

      // Verificar si la cancha existe
      const cancha = await this.canchaService.getById(idCancha);
      if (!cancha) {
        throw new BadRequestException(`La cancha con ID ${idCancha} no existe`);
      }

      // Verificar duplicados
      const turnosExistentes = await this.turnoRepository.findByCanchaAndFecha(
        idCancha,
        fecha,
      );
      const duplicado = turnosExistentes.find(
        (t) => t.horaInicio === horaInicio,
      );
      if (duplicado) {
        throw new BadRequestException(
          `Ya existe un turno en la cancha ${idCancha} con fecha ${fecha} y hora ${horaInicio}`,
        );
      }

      // Determinar el idUsuario correcto según el rol
      let idUsuarioParaTurno = idUsuario;
      
      if (user.rol === UserRole.JUGADOR) {
        // Para jugadores, buscar su perfil y usar Jugador.idUsuario
        const jugador = await this.jugadorService.findByUsuarioId(idUsuario);
        if (!jugador) {
          throw new NotFoundException('No se encontró el perfil de jugador para el usuario');
        }
        idUsuarioParaTurno = jugador.idUsuario;
      }

      const tipoTurno: TipoTurno = user.rol == UserRole.CLUB ? TipoTurno.CERRADO : (tipo || TipoTurno.CERRADO);
      
      const nuevoTurno = await this.turnoRepository.create({
        idCancha,
        fecha,
        horaInicio,
        horaFin,
        tipo: tipoTurno,
        slotsTotal: slotsTotal || 4,
        idUsuario: idUsuarioParaTurno,
      });

      if (user.rol === UserRole.JUGADOR) {
        const jugador = await this.jugadorService.findByUsuarioId(idUsuario);
        if (!jugador) {
          throw new NotFoundException('No se encontró el perfil de jugador para el usuario');
        }

        // Crear DetalleTurno para el owner con estado SELECCIONADO
        await this.detalleTurnoService.createDetalleTurno(
          nuevoTurno.id,
          jugador.id,
          new Date(),
          EstadoDetalle.SELECCIONADO,
        );
      }

      turnosCreados.push(nuevoTurno);
    }

    return turnosCreados;
  }

  async getTurnosByClub(clubId: number): Promise<Turno[]> {
    return this.turnoRepository.findTurnoByClub(clubId);
  }
}
