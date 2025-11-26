import { IsNotEmpty, IsNumber, IsString, IsOptional } from 'class-validator';

export class CreatePaesResultDto {
  @IsNotEmpty()
  @IsNumber()
  examId: number;

  @IsNotEmpty()
  @IsString()
  course: string;

  @IsOptional()
  @IsNumber()
  avgScore?: number;

  @IsOptional()
  @IsNumber()
  minScore?: number;

  @IsOptional()
  @IsNumber()
  maxScore?: number;

  @IsOptional()
  @IsNumber()
  passRate?: number;

  @IsOptional()
  @IsString()
  link?: string;
}
