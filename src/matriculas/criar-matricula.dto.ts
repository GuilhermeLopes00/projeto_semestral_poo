import { IsDateString, IsInt, IsNotEmpty, Min } from 'class-validator';

export class CriarMatriculaDTO {
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  alunoId!: number;

  @IsInt()
  @Min(1)
  @IsNotEmpty()
  planoId!: number;

  @IsDateString()
  @IsNotEmpty()
  dataInicio!: string;
}
