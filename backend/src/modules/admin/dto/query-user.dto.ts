import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';

export class QueryUsersDto {
  @IsOptional() @IsString()
  search?: string; // busca en email

  @IsOptional() @IsIn([UserRole.JUGADOR, UserRole.CLUB, UserRole.ADMIN])
  rol?: UserRole;

  @IsOptional()
  baneado?: 'true' | 'false';

  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number = 1;

  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  limit?: number = 10;

  @IsOptional() @IsIn(['id','email','rol','createdAt','baneado'])
  sortBy?: 'id' | 'email' | 'rol' | 'createdAt' | 'baneado' = 'id';

  @IsOptional() @IsIn(['ASC','DESC'])
  order?: 'ASC' | 'DESC' = 'ASC';
}
