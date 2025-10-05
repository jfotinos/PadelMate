import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario, UserRole } from '../entities/usuario.entity';
import { RegisterUsuarioDto } from '../dto/register-usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(Usuario)
        private readonly usuarioRepo: Repository<Usuario>,
    ) { }

    async register(dto: RegisterUsuarioDto): Promise<Usuario> {
        const exists = await this.usuarioRepo.findOne({ where: { email: dto.email } });
        if (exists) throw new Error('Email ya registrado');
        const hashedPassword = await bcrypt.hash(dto.password, 10); // 10 = salt rounds (+ seguro, + lento)
        const usuario = this.usuarioRepo.create({
            email: dto.email,
            password: hashedPassword,
            rol: dto.rol,
            nombre: dto.nombre || '',
            usuario: dto.usuario || '',
        });
        return this.usuarioRepo.save(usuario);
    }
}