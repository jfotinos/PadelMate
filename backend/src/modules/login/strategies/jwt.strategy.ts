import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

interface JwtPayload {
    sub: number;
    email: string;
    role: string;
}

// Función para extraer la cookie
const cookieExtractor = (req: Request) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['access_token'];
    }
    return token;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(configService: ConfigService) {
        const secret = configService.get<string>('JWT_ACCESS_SECRET');
        if (!secret) {
            throw new UnauthorizedException('JWT_ACCESS_SECRET not set');
        }

        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                cookieExtractor, //Primero busca en la cookie
                ExtractJwt.fromAuthHeaderAsBearerToken(), //Luego en el header Authorization
            ]),
            secretOrKey: secret,
            ignoreExpiration: false,
            passReqToCallback: false,
        });
    }

    async validate(payload: JwtPayload) {
        return {
            id: payload.sub,
            email: payload.email,
            role: payload.role
        };
    }
}
