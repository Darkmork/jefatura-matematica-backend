import { IsNotEmpty, IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateReplacementDto {
  @IsNotEmpty()
  @IsNumber()
  absenceId: number;

  @IsNotEmpty()
  @IsNumber()
  block: number; // Módulo 1-8

  @IsNotEmpty()
  @IsString()
  startTime: string;

  @IsNotEmpty()
  @IsString()
  endTime: string;

  @IsNotEmpty()
  @IsString()
  course: string;

  @IsOptional()
  @IsString()
  replacementTeacher?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
