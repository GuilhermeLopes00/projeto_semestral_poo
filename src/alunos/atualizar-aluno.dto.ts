import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Matricula } from 'src/matriculas/matricula.entity';

export class AtualizarAlunoDTO {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nome?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  cpf?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  email?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  telefone?: string;

  @IsOptional()
  @IsNotEmpty()
  matriculas?: Matricula[];
}
