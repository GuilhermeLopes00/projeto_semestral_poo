import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CriarAlunoDTO } from './criar-aluno.dto';
import { AtualizarAlunoDTO } from './atualizar-aluno.dto';
import { Aluno } from './aluno.entity';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly alunosService: AlunosService) {}

  @Get()
  async listar(): Promise<Aluno[]> {
    return this.alunosService.listar();
  }

  @Get(':id')
  async buscar(@Param('id', ParseIntPipe) id: number): Promise<Aluno> {
    return this.alunosService.buscar(id);
  }

  @Post()
  async criar(@Body() dados: CriarAlunoDTO): Promise<Aluno> {
    return this.alunosService.criar(dados);
  }

  @Patch(':id')
  async atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AtualizarAlunoDTO,
  ): Promise<Aluno> {
    return this.alunosService.atualizar(id, dados);
  }

  @Delete(':id')
  async deletar(@Param('id', ParseIntPipe) id: number) {
    return this.alunosService.deletar(id);
  }
}
