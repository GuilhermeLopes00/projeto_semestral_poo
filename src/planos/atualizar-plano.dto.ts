import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class AtualizarPlanoDTO {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nome?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  duracaoMeses?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  valor?: number;

  @IsOptional()
  @IsBoolean()
  @IsNotEmpty()
  ativo?: boolean;
}
