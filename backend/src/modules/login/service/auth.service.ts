import {
    Injectable,
    UnauthorizedException,
    ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuarioService } from '../../usuario/service/usuario.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '../dto/login.dto';
import { TokenDto } from '../dto/token.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(
        private readonly usuariosService: UsuarioService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) { }

    async login(dto: LoginDto): Promise<any> {
        const usuario = await this.usuariosService.findByEmail(dto.email);
        if (!usuario || !(await bcrypt.compare(dto.password, usuario.password))) {
            throw new UnauthorizedException('Credenciales incorrectas');
        }

        if (usuario?.baneado) {
            throw new ForbiddenException('Usuario baneado por el administrador');
        }

        const payload = { sub: usuario.id, usuario: usuario.email, role: usuario.rol };

        const accessToken = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
            expiresIn: '15m',
        });

        const refreshToken = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            expiresIn: '7d',
        });

        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        await this.usuariosService.updateRefreshToken(usuario.id, hashedRefreshToken);

        return { 
            accessToken, 
            refreshToken,
            user: {
                id: usuario.id,
                email: usuario.email,
                rol: usuario.rol
            }
        };
    }

    async logout(userId: number): Promise<void> {
        console.log(await this.usuariosService.removeRefreshToken(userId));
    }

    async refresh(userId: number, refreshToken: string): Promise<TokenDto> {
        const usuario = await this.usuariosService.findById(userId);
        if (!usuario || !usuario.refreshToken) {
            throw new ForbiddenException('Access denied');
        }

        const isMatch = await bcrypt.compare(refreshToken, usuario.refreshToken);
        if (!isMatch) {
            throw new ForbiddenException('Invalid refresh token');
        }

        const payload = { sub: usuario.id, usuario: usuario.email };

        const accessToken = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
            expiresIn: '15m',
        });

        const newRefreshToken = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            expiresIn: '7d',
        });

        const hashed = await bcrypt.hash(newRefreshToken, 10);
        await this.usuariosService.updateRefreshToken(usuario.id, hashed);

        return { accessToken, refreshToken: newRefreshToken };
    }
}
