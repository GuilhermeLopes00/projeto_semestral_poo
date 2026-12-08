# Projeto Semestral - Academia

Este é o nosso projeto semestral: uma API REST para uma academia, que faz o cadastro de alunos, planos e matrículas.

## Tecnologias

- Node.js + TypeScript
- NestJS
- TypeORM
- PostgreSQL

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Copie o `.env.example` para `.env` e preencha com os dados do seu PostgreSQL.

3. Crie o banco e cadastre os dados iniciais (planos Mensal, Semestral e Anual, 2 alunos e 2 matrículas de exemplo):

```bash
npx ts-node src/seed.ts
```

4. Inicie a API:

```bash
npm run start:dev
```

A API roda em `http://localhost:3000`.

## Endpoints

**Alunos**

- `GET /alunos` – lista os alunos
- `GET /alunos/:id` – busca um aluno
- `POST /alunos` – cadastra um aluno
- `PATCH /alunos/:id` – atualiza um aluno
- `DELETE /alunos/:id` – remove um aluno

**Planos**

- `GET /planos` – lista os planos
- `GET /planos/ativos` – lista os planos ativos
- `GET /planos/:id` – busca um plano
- `POST /planos` – cadastra um plano
- `PATCH /planos/:id` – atualiza um plano

**Matrículas**

- `GET /matriculas` – lista as matrículas
- `GET /matriculas/:id` – busca uma matrícula
- `POST /matriculas` – matricula um aluno em um plano
- `PATCH /matriculas/:id/cancelar` – cancela uma matrícula

A data de fim da matrícula é calculada automaticamente pela duração do plano.

## Autores

- Guilherme Lopes – [@GuilhermeLopes00](https://github.com/GuilhermeLopes00)
- Giovana Gomes da Silva – [@GiovanaGomesdaSilva](https://github.com/GiovanaGomesdaSilva)
