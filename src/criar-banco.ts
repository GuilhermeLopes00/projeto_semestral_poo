import { DataSource } from 'typeorm';
import { opcoesBanco } from './banco';
import { Plano } from './planos/plano.entity';

async function criarBanco() {
  const servidor = new DataSource({ ...opcoesBanco, database: 'postgres' });
  await servidor.initialize();
  await servidor
    .createQueryRunner()
    .createDatabase(String(opcoesBanco.database), true);
  await servidor.destroy();

  const banco = new DataSource(opcoesBanco);
  await banco.initialize();

  const repositorio = banco.getRepository(Plano);
  if ((await repositorio.count()) > 0) {
    console.log('a tabela Planos já tem dados');
  } else {
    await repositorio.save([
      { nome: 'Mensal', duracaoMeses: 1, valor: 99.99 },
      { nome: 'Semestral', duracaoMeses: 6, valor: 499.99 },
      { nome: 'Anual', duracaoMeses: 12, valor: 1099.99 },
    ]);
    console.log('Planos cadastrados');
  }

  await banco.destroy();
}

criarBanco();
