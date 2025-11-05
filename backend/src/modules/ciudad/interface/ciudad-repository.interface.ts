import { CreateCiudadDto, UpdateCiudadDto } from '../dto/ciudad.dto';
import { Ciudad } from '../entity/ciudad.entity';


export interface ICiudadRepository {
  createCiudad(dto: CreateCiudadDto): Promise<Ciudad>;
  getAll(): Promise<Ciudad[]>;
  getById(id: number): Promise<Ciudad>;
  updateCiudad(id: number, dto: UpdateCiudadDto): Promise<Ciudad>;
  deleteCiudad(id: number): Promise<void>;
}
