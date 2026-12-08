import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Matricula } from '../matriculas/matricula.entity';

@Entity('planos')
export class Plano {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  duracaoMeses!: number;

  @Column({ type: 'float' })
  valor!: number;

  @Column({ default: true })
  ativo!: boolean;

  @OneToMany(() => Matricula, (matricula) => matricula.plano)
  matriculas!: Matricula[];
}
