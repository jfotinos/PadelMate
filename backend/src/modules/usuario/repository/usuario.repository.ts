import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUsuarioRepository } from '../interface/usuario-repository.interface';
import { Usuario } from '../entity/usuario.entity';

@Injectable()
export class UsuarioRepository implements IUsuarioRepository {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) { }

  async findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }

  async findOneById(id: number): Promise<Usuario | undefined> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    return usuario === null ? undefined : usuario;
  }

  async findOne(usuario: string): Promise<Usuario | null> {
    return this.usuarioRepository.findOne({ where: { usuario } });
  }

  async updateRefreshToken(userId: number, refreshToken: string): Promise<void> {
    await this.usuarioRepository.update(userId, { refreshToken });
  }

  async removeRefreshToken(userId: number): Promise<void> {
    await this.usuarioRepository.update(userId, { refreshToken: null });
  }

  async create(data: Partial<Usuario>): Promise<Usuario> {
    const newUsuario = this.usuarioRepository.create(data);
    return this.usuarioRepository.save(newUsuario);
  }

  async save(usuario: Usuario): Promise<Usuario> {
    return this.usuarioRepository.save(usuario);
  }

  async findByRefreshToken(refreshToken: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.find({
      where: { refreshToken: refreshToken }
    });

    return usuario.length ? usuario[0] : null;
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({ where: { email: email } });
    return usuario === null ? null : usuario;
  }
}

