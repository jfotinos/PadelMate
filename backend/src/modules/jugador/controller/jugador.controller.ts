import { 
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Request,
  UseGuards,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JugadorService } from '../service/jugador.service';
import { CreateJugadorDto, ResponseJugadorDto } from '../dto/jugador.dto';

@Controller('jugador')
export class JugadorController {
  constructor(private readonly jugadorService: JugadorService) {}

  @Get('/')
  // @UseGuards(AuthGuard('jwt'))
  async getAllJugadores(): Promise<ResponseJugadorDto[]> {
    return this.jugadorService.findAll();
  }

  @Get('/usuario')
//   @UseGuards(AuthGuard('jwt'))
  async getJugadorByUsuario(@Request() req): Promise<ResponseJugadorDto> {
    const userId = req.user.sub;
    if (!userId) throw new BadRequestException('Usuario no encontrado en el token');
    return this.jugadorService.findByUsuarioId(userId);
  }

  @Get('/:id')
  @UseGuards(AuthGuard('jwt'))
  async getJugadorById(@Param('id', ParseIntPipe) id: number): Promise<ResponseJugadorDto> {
    return this.jugadorService.findOneById(id);
  }

  @Post('/')
//   @UseGuards(AuthGuard('jwt'))
  async createJugador(@Body() dto: CreateJugadorDto): Promise<ResponseJugadorDto> {
    return this.jugadorService.create(dto);
  }

  @Put('/:id')
//   @UseGuards(AuthGuard('jwt'))
  async updateJugador(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateJugadorDto,
  ): Promise<ResponseJugadorDto> {
    return this.jugadorService.updateJugador(id, dto);
  }

  @Delete('/:id')
//   @UseGuards(AuthGuard('jwt'))
  async deleteJugador(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    await this.jugadorService.deleteById(id);
    return { message: `Jugador con ID ${id} eliminado correctamente` };
  }
}
