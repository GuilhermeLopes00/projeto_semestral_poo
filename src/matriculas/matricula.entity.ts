import { Aluno } from 'src/alunos/aluno.entity';
import { Plano } from 'src/planos/plano.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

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

  @Column({ default: 'ATIVA' })
  status!: string;
}
