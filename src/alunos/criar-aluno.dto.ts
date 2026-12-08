import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Matricula } from 'src/matriculas/matricula.entity';

export class CriarAlunoDTO {
  @IsString()
  @IsNotEmpty()
  nome!: string;

  @IsString()
  @IsNotEmpty()
  cpf!: string;

  @IsString()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  telefone!: string;

  @IsOptional()
  @IsNotEmpty()
  matricula?: Matricula[];
}
