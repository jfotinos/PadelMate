import { Controller, Post, Body } from '@nestjs/common';
import { UsuarioService } from '../service/usuario.service';
import { RegisterUsuarioDto } from '../dto/register-usuario.dto';
import { Usuario } from '../entity/usuario.entity';

@Controller('api/usuario')
export class UsuarioController {
    constructor(private readonly usuarioService: UsuarioService) { }

    @Post('register')
    async register(@Body() dto: RegisterUsuarioDto): Promise<Usuario> {
        return this.usuarioService.register(dto);
    }
}