import { IsNotEmpty, IsString, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { PaesExamType, PaesExamStatus } from '../entities/paes-exam.entity';

export class CreatePaesExamDto {
  @IsNotEmpty()
  @IsEnum(PaesExamType)
  type: PaesExamType;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  editorial?: string;

  @IsOptional()
  @IsDateString()
  datePlanned?: string;

  @IsOptional()
  @IsDateString()
  dateApplied?: string;

  @IsOptional()
  @IsEnum(PaesExamStatus)
  status?: PaesExamStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
