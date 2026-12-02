import 'dotenv/config';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { Aluno } from './alunos/aluno.entity';
import { Matricula } from './matriculas/matricula.entity';
import { Plano } from './planos/plano.entity';

export const opcoesBanco: PostgresConnectionOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USUARIO,
  password: process.env.DB_SENHA,
  database: process.env.DB_NOME,
  entities: [Aluno, Matricula, Plano],
  synchronize: true,
};
