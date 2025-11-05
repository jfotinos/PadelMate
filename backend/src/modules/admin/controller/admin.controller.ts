import { Controller, Get, Param, Delete, Patch, Body, Query, UseGuards, ForbiddenException, Req, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { AdminService } from '../service/admin.service';
import { QueryUsersDto } from '../dto/query-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { UserRole } from '../../usuario/entity/usuario.entity';


@UseInterceptors(ClassSerializerInterceptor)
@UseGuards(AuthGuard('jwt'))
@Controller('admin/users')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  private assertAdmin(req: Request & { user?: { [k: string]: any } }) {
    const actualRole = req.user?.rol ?? req.user?.role ?? null;
    if (String(actualRole).toLowerCase() !== String(UserRole.ADMIN).toLowerCase()) {
      console.error('assertAdmin: user payload =', req.user);
      throw new ForbiddenException('Acceso denegado');
    }
  }

  @Get()
  list(@Req() req: Request & { user?: { rol?: UserRole } }, @Query() q: QueryUsersDto) {
    this.assertAdmin(req);
    return this.adminService.findAll(q);
  }

  @Patch(':id/ban')
  ban(@Req() req: Request & { user?: { rol?: UserRole } }, @Param('id') id: number) {
    this.assertAdmin(req);
    return this.adminService.toggleBan(Number(id), true);
  }

  @Patch(':id/unban')
  unban(@Req() req: Request & { user?: { rol?: UserRole } }, @Param('id') id: number) {
    this.assertAdmin(req);
    return this.adminService.toggleBan(Number(id), false);
  }

  @Delete(':id')
  remove(@Req() req: Request & { user?: { rol?: UserRole } }, @Param('id') id: number) {
    this.assertAdmin(req);
    return this.adminService.deleteUser(Number(id));
  }
}
