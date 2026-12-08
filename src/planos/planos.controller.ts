import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { PlanosService } from './planos.service';
import { Plano } from './plano.entity';
import { AtualizarPlanoDTO } from './atualizar-plano.dto';
import { CriarPlanoDTO } from './criar-plano.dto';

@Controller('planos')
export class PlanosController {
  constructor(private readonly planosService: PlanosService) {}

  @Get()
  async listar(): Promise<Plano[]> {
    return this.planosService.listar();
  }

  @Get('ativos')
  async listarAtivos(): Promise<Plano[]> {
    return this.planosService.listarAtivos();
  }

  @Get(':id')
  async buscar(@Param('id', ParseIntPipe) id: number): Promise<Plano> {
    return this.planosService.buscar(id);
  }

  @Post()
  async criar(@Body() dados: CriarPlanoDTO): Promise<Plano> {
    return this.planosService.criar(dados);
  }

  @Patch(':id')
  async atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AtualizarPlanoDTO,
  ): Promise<Plano> {
    return this.planosService.atualizar(id, dados);
  }
}
