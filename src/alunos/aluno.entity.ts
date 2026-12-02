import { Matricula } from 'src/matriculas/matricula.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('alunos')
export class Aluno {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column({ unique: true })
  cpf!: string;

  @Column()
  email!: string;

  @Column()
  telefone!: string;

  @OneToMany(() => Matricula, (matricula) => matricula.aluno)
  matriculas!: Matricula[];
}
