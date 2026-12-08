import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CriarPlanoDTO {
  @IsString()
  @IsNotEmpty()
  nome!: string;

  @IsInt()
  @Min(1)
  @IsNotEmpty()
  duracaoMeses!: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  valor!: number;
}
