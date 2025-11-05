import {
    Controller,
    Post,
    Body,
    UseGuards,
    Req,
    Res,
    Get,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto } from '../dto/login.dto';
import { JwtRefreshGuard } from '../../guards/jwt-refresh.guard';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { Request, Response } from 'express';
import { ref } from 'process';

declare module 'express' {
    interface Request {
        user?: any;
    }
}

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }


    @Post('login')
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    async login(
        @Body() dto: LoginDto,
        @Res({ passthrough: true }) res: Response,
    ) {
        // Si llega aquí, mail y password existen y son válidos
        const tokens = await this.authService.login(dto);

        // Setear cookie HttpOnly con accessToken
        res.cookie('access_token', tokens.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 15, // 15 minutos
            path: '/',
        });

        // Setear cookie HttpOnly con refreshToken
        res.cookie('refresh_token', tokens.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 24 * 7, // 7 días
            path: '/',
        });

        return { 
            message: 'Login exitoso',
            user: tokens.user 
        };
    }


    @UseGuards(JwtRefreshGuard)
    @Post('refresh')
    async refresh(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        const user = req.user as any; // payload del token
        const refreshToken = req.cookies['refresh_token'];
        const tokens = await this.authService.refresh(user.sub, refreshToken);

        // Actualizar cookies con tokens nuevos
        res.cookie('access_token', tokens.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 15,
            path: '/',
        });

        res.cookie('refresh_token', tokens.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 24 * 7,
            path: '/',
        });

        return { message: 'Tokens actualizados' };
    }

    @Post('logout')
    @UseGuards(JwtAuthGuard)
    async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
        console.log("Cookies recibidas:", req.cookies);

        const user = req.user as any;
        console.log("Usuario identificado:", user.sub);

        await this.authService.logout(user.sub);

        res.clearCookie('access_token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
        });

        res.clearCookie('refresh_token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
        });

        return { message: 'Logout exitoso' };
    }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    async me(@Req() req: Request) {
        console.log('Cookies recibidas:', req.cookies);
        return req.user;
    }
}