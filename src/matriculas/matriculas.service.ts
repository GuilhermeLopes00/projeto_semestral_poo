import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Matricula } from './matricula.entity';
import { Repository } from 'typeorm';
import { CriarMatriculaDTO } from './criar-matricula.dto';
import { Aluno } from '../alunos/aluno.entity';
import { Plano } from '../planos/plano.entity';

@Injectable()
export class MatriculasService {
  constructor(
    @InjectRepository(Matricula)
    private readonly repositorio: Repository<Matricula>,
    @InjectRepository(Aluno)
    private readonly repositorioAluno: Repository<Aluno>,
    @InjectRepository(Plano)
    private readonly repositorioPlano: Repository<Plano>,
  ) {}

  async listar(): Promise<Matricula[]> {
    return await this.repositorio.find({ relations: ['aluno', 'plano'] });
  }

  async buscar(id: number): Promise<Matricula> {
    const matricula = await this.repositorio.findOne({
      where: { id },
      relations: ['aluno', 'plano'],
    });
    if (!matricula)
      throw new NotFoundException(`Matricula ${id} não encontrada`);
    return matricula;
  }

  async criar(dados: CriarMatriculaDTO): Promise<Matricula> {
    const aluno = await this.repositorioAluno.findOneBy({ id: dados.alunoId });
    if (!aluno)
      throw new NotFoundException(`Aluno ${dados.alunoId} não encontrado`);
    const plano = await this.repositorioPlano.findOneBy({ id: dados.planoId });
    if (!plano)
      throw new NotFoundException(`Plano ${dados.planoId} não encontrado`);
    if (!plano.ativo)
      throw new BadRequestException(`Plano ${dados.planoId} não está ativo`);
    const data = new Date(dados.dataInicio);
    data.setUTCMonth(data.getUTCMonth() + plano.duracaoMeses);
    const dataFim = data.toISOString().slice(0, 10);
    const matricula = this.repositorio.create({
      aluno,
      plano,
      dataInicio: dados.dataInicio,
      dataFim,
    });
    return await this.repositorio.save(matricula);
  }

  async cancelar(id: number): Promise<Matricula> {
    const matricula = await this.buscar(id);
    matricula.ativo = false;
    return await this.repositorio.save(matricula);
  }
}
