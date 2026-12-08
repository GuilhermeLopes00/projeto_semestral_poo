import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Plano } from '../planos/plano.entity';
import { Aluno } from '../alunos/aluno.entity';

@Entity('matriculas')
export class Matricula {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Aluno, (aluno) => aluno.matriculas, { onDelete: 'CASCADE' })
  aluno!: Aluno;

  @ManyToOne(() => Plano, (plano) => plano.matriculas)
  plano!: Plano;

  @Column({ type: 'date' })
  dataInicio!: string;

  @Column({ type: 'date' })
  dataFim!: string;

  @Column({ default: true })
  ativo!: boolean;
}
