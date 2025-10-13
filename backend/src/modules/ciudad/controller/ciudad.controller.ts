import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { CiudadService } from '../service/ciudad.service';
import { CreateCiudadDto, UpdateCiudadDto } from '../dto/ciudad.dto';


@Controller('api/ciudad')
export class CiudadController {
  constructor(private readonly ciudadService: CiudadService) { }

  @Post()
  create(@Body() dto: CreateCiudadDto) {
    return this.ciudadService.create(dto);
  }

  @Get()
  findAll() {
    return this.ciudadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.ciudadService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateCiudadDto) {
    return this.ciudadService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.ciudadService.remove(id);
  }
}
