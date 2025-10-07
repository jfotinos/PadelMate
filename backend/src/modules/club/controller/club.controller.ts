import {
    Controller,
    Post,
    Body,
    Get,
    UseGuards,
    Request,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ClubService } from '../service/club.service';
import { CreateClubDto, ResponseClubDto } from '../dto/club.dto';
import { Club } from '../entity/club.entity';

@Controller('api/club')
export class ClubController {
    constructor(private readonly clubService: ClubService) { }

    /**
     * Obtener el club asociado al usuario autenticado
     */
    @Get('/')
    @UseGuards(AuthGuard('jwt'))
    async getClub(@Request() req): Promise<ResponseClubDto> {
        const userId = req.user.sub;
        return this.clubService.getClubByUsuario(userId);
    }

    /**
     * Obtener todos los clubes
     */
    @Get('all')
    async getAllClubs(): Promise<ResponseClubDto[]> {
        const clubes = await this.clubService.getAll();
        return clubes.map((club) => ResponseClubDto.fromEntity(club));
    }

    /**
     * Obtener un club por ID
     */
    @Get(':id')
    async getClubById(
        @Param('id', ParseIntPipe) id: number,
    ): Promise<ResponseClubDto> {
        const club = await this.clubService.getById(id);
        return ResponseClubDto.fromEntity(club);
    }

    /**
     * Registrar un nuevo club (solo si el usuario aún no tiene uno asociado)
     */
    @Post('register')
    @UseGuards(AuthGuard('jwt'))
    async registerClub(
        @Request() req,
        @Body() dto: CreateClubDto,
    ): Promise<Club> {
        const userId = req.user.sub;
        return this.clubService.registerClub(userId, dto);
    }
}
