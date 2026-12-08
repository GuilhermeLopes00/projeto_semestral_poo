import { Injectable, NotFoundException } from '@nestjs/common';
import { Plano } from './plano.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CriarPlanoDTO } from './criar-plano.dto';
import { AtualizarPlanoDTO } from './atualizar-plano.dto';

@Injectable()
export class PlanosService {
  constructor(
    @InjectRepository(Plano)
    private readonly repositorio: Repository<Plano>,
  ) {}

  async listar(): Promise<Plano[]> {
    return await this.repositorio.find({ relations: ['matriculas'] });
  }

  async buscar(id: number): Promise<Plano> {
    const plano = await this.repositorio.findOne({
      where: { id },
      relations: ['matriculas'],
    });
    if (!plano) throw new NotFoundException(`Plano ${id} não encontrado`);
    return plano;
  }

  async listarAtivos(): Promise<Plano[]> {
    return await this.repositorio.find({ where: { ativo: true } });
  }

  async criar(dados: CriarPlanoDTO): Promise<Plano> {
    const plano = this.repositorio.create(dados);
    return await this.repositorio.save(plano);
  }

  async atualizar(id: number, dados: AtualizarPlanoDTO): Promise<Plano> {
    const plano = await this.buscar(id);
    this.repositorio.merge(plano, dados);
    return await this.repositorio.save(plano);
  }
}
