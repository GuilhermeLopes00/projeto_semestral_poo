import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { MatriculasService } from './matriculas.service';
import { Matricula } from './matricula.entity';
import { CriarMatriculaDTO } from './criar-matricula.dto';

@Controller('matriculas')
export class MatriculasController {
  constructor(private readonly matriculasService: MatriculasService) {}

  @Get()
  async listar(): Promise<Matricula[]> {
    return this.matriculasService.listar();
  }

  @Get(':id')
  async buscar(@Param('id', ParseIntPipe) id: number): Promise<Matricula> {
    return this.matriculasService.buscar(id);
  }

  @Post()
  async criar(@Body() dados: CriarMatriculaDTO): Promise<Matricula> {
    return this.matriculasService.criar(dados);
  }

  @Patch(':id/cancelar')
  async cancelar(@Param('id', ParseIntPipe) id: number): Promise<Matricula> {
    return this.matriculasService.cancelar(id);
  }
}
