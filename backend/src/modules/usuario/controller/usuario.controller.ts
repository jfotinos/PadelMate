import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { UsuarioService } from '../service/usuario.service';
import { RegisterUsuarioDto, ResponseUsuarioDto } from '../dto/usuario.dto';
import { Usuario } from '../entity/usuario.entity';
import { AuthGuard } from '@nestjs/passport';

@Controller('api/user')
export class UsuarioController {
    constructor(private readonly usuarioService: UsuarioService) { }

    @Get('/')
    @UseGuards(AuthGuard('jwt'))
    async getUser(@Request() req): Promise<ResponseUsuarioDto> {
        const userId = req.user.sub;
        return this.usuarioService.getUser(userId);
    }

    @Post('register')
    async register(@Body() dto: RegisterUsuarioDto): Promise<Usuario> {
        return this.usuarioService.register(dto);
    }
}