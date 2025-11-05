import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Usuario } from 'src/modules/usuario/entity/usuario.entity';
import { UpdateUserDto } from '../dto/update-user.dto';
import { QueryUsersDto } from '../dto/query-user.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Usuario)
    private readonly userRepo: Repository<Usuario>,
  ) {}

  async findAll(q: QueryUsersDto) {
    const where: FindOptionsWhere<Usuario> = {};
    if (q.search) where.email = Like(`%${q.search}%`);
    if (q.rol) where.rol = q.rol as any;
    if (q.baneado === 'true') where.baneado = true as any;
    if (q.baneado === 'false') where.baneado = false as any;

    const take = q.limit ?? 10;
    const page = q.page ?? 1;
    const skip = (page - 1) * take;

    const [items, total] = await this.userRepo.findAndCount({
      where,
      order: { [q.sortBy || 'id']: q.order || 'ASC' } as any,
      skip,
      take,
      select: ['id', 'email', 'rol', 'baneado', 'createdAt', 'updatedAt'] as any,
    });

    return {
      meta: { total, page, limit: take, pages: Math.ceil(total / take) },
      data: items,
    };
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async updateUser(id: number, dto: UpdateUserDto) {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.userRepo.save(user);
  }

  async toggleBan(id: number, banned: boolean) {
    const user = await this.findOne(id);
    user.baneado = banned;
    return this.userRepo.save(user);
  }

  async deleteUser(id: number) {
    const res = await this.userRepo.delete(id);
    if (res.affected === 0) throw new NotFoundException('Usuario no encontrado');
    return { message: 'Usuario eliminado correctamente' };
  }
}
