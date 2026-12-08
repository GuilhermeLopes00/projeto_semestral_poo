import { Injectable, NotFoundException } from '@nestjs/common';
import { Aluno } from './aluno.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CriarAlunoDTO } from './criar-aluno.dto';
import { AtualizarAlunoDTO } from './atualizar-aluno.dto';

@Injectable()
export class AlunosService {
  constructor(
    @InjectRepository(Aluno)
    private readonly repositorio: Repository<Aluno>,
  ) {}
  async listar(): Promise<Aluno[]> {
    return await this.repositorio.find({ relations: ['matriculas'] });
  }

  async buscar(id: number): Promise<Aluno> {
    const aluno = await this.repositorio.findOne({
      where: { id },
      relations: ['matriculas'],
    });
    if (!aluno) throw new NotFoundException(`Aluno ${id} não encontrado`);
    return aluno;
  }

  async criar(dados: CriarAlunoDTO): Promise<Aluno> {
    const aluno = this.repositorio.create(dados);
    return await this.repositorio.save(aluno);
  }

  async atualizar(id: number, dados: AtualizarAlunoDTO): Promise<Aluno> {
    const aluno = await this.buscar(id);
    this.repositorio.merge(aluno, dados);
    return await this.repositorio.save(aluno);
  }

  async remover(id: number): Promise<void> {
    const aluno = await this.buscar(id);
    await this.repositorio.remove(aluno);
  }
}
