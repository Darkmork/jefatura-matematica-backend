import { IsNotEmpty, IsString, IsEnum, IsOptional, IsDateString, IsBoolean, IsObject } from 'class-validator';
import { AssessmentType } from '../entities/assessment.entity';

export class CreateAssessmentDto {
  @IsNotEmpty()
  @IsEnum(AssessmentType)
  type: AssessmentType;

  @IsNotEmpty()
  @IsString()
  course: string;

  @IsNotEmpty()
  @IsString()
  teacher: string;

  @IsNotEmpty()
  @IsDateString()
  submittedDate: string;

  @IsOptional()
  @IsDateString()
  reviewedDate?: string;

  @IsOptional()
  @IsObject()
  checklist?: {
    objetivosAlineados?: boolean;
    instrumentoAdecuado?: boolean;
    instruccionesClaras?: boolean;
    puntajeAsignado?: boolean;
    nivelDificultadApropiado?: boolean;
    tiempoAdecuado?: boolean;
  };

  @IsOptional()
  @IsString()
  comments?: string;

  @IsOptional()
  @IsBoolean()
  approved?: boolean;
}
