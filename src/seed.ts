import { DataSource } from 'typeorm';
import { opcoesBanco } from './banco';
import { Plano } from './planos/plano.entity';
import { Aluno } from './alunos/aluno.entity';
import { Matricula } from './matriculas/matricula.entity';

async function seed() {
  async function criarBanco() {
    const servidor = new DataSource({ ...opcoesBanco, database: 'postgres' });
    await servidor.initialize();
    await servidor
      .createQueryRunner()
      .createDatabase(String(opcoesBanco.database), true);
    await servidor.destroy();
  }

  await criarBanco();

  const banco = new DataSource(opcoesBanco);
  await banco.initialize();

  const repositorioPlano = banco.getRepository(Plano);
  const repositorioAluno = banco.getRepository(Aluno);
  const repositorioMatricula = banco.getRepository(Matricula);

  // 1. se já tiver dados, não insere de novo
  if ((await repositorioPlano.count()) > 0) {
    console.log('O banco já possui dados');
  } else {
    const [mensal, semestral, anual] = await repositorioPlano.save([
      { nome: 'Mensal', duracaoMeses: 1, valor: 99.99 },
      { nome: 'Semestral', duracaoMeses: 6, valor: 499.99 },
      { nome: 'Anual', duracaoMeses: 12, valor: 1099.99 },
    ]);
    console.log('Planos cadastrados');
    const [aluno1, aluno2] = await repositorioAluno.save([
      {
        nome: 'João da Silva',
        cpf: '11111111111',
        email: 'aluno1@teste.com',
        telefone: '66900000001',
      },
      {
        nome: 'Valentina de Sousa',
        cpf: '22222222222',
        email: 'aluno2@teste.com',
        telefone: '66900000002',
      },
    ]);
    console.log('Alunos cadastrados');
    await repositorioMatricula.save([
      {
        aluno: aluno1,
        plano: semestral,
        dataInicio: '2026-03-01',
        dataFim: '2026-09-01',
      },
      {
        aluno: aluno2,
        plano: mensal,
        dataInicio: '2026-03-01',
        dataFim: '2026-04-01',
      },
    ]);
    console.log('Matriculas cadastradas');
  }

  await banco.destroy();
}

seed();
