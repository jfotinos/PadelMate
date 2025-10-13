import { Controller, Get, Post, Put, Delete, Param, Body, Request, UseGuards, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ClubService } from '../service/club.service';
import { CreateClubDto, ResponseClubDto } from '../dto/club.dto';


@Controller('api/club')
export class ClubController {
    constructor(private readonly clubService: ClubService) { }

    @Get('/')
    // @UseGuards(AuthGuard('jwt'))
    async getAllClubs(): Promise<ResponseClubDto[]> {
        return this.clubService.getAllClubs();
    }

    @Get('/usuario')
    @UseGuards(AuthGuard('jwt'))
    async getClubByUsuario(@Request() req): Promise<ResponseClubDto> {
        const userId = req.user.sub;
        return this.clubService.getClubByUsuario(userId);
    }


    @Get('/:id')
    @UseGuards(AuthGuard('jwt'))
    async getClubById(@Param('id', ParseIntPipe) id: number): Promise<ResponseClubDto> {
        return this.clubService.getClubById(id);
    }

    @Post('/')
    @UseGuards(AuthGuard('jwt'))
    async createClub(@Body() dto: CreateClubDto): Promise<ResponseClubDto> {
        return this.clubService.createClub(dto);
    }

    @Put('/:id')
    @UseGuards(AuthGuard('jwt'))
    async updateClub(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: CreateClubDto,
    ): Promise<ResponseClubDto> {
        return this.clubService.updateClub(id, dto);
    }

    @Delete('/:id')
    @UseGuards(AuthGuard('jwt'))
    async deleteClub(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
        await this.clubService.deleteClub(id);
        return { message: `Club con ID ${id} eliminado correctamente` };
    }
}
