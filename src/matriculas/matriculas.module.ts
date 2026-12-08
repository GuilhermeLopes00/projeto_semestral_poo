import { Module } from '@nestjs/common';
import { MatriculasController } from './matriculas.controller';
import { MatriculasService } from './matriculas.service';
import { Matricula } from './matricula.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plano } from '../planos/plano.entity';
import { Aluno } from '../alunos/aluno.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Matricula, Aluno, Plano])],
  controllers: [MatriculasController],
  providers: [MatriculasService],
})
export class MatriculasModule {}
