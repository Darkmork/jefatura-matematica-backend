import { IsNotEmpty, IsString, IsDateString, IsOptional, IsBoolean, IsObject } from 'class-validator';

export class CreateObservationDto {
  @IsNotEmpty()
  @IsString()
  teacher: string;

  @IsNotEmpty()
  @IsString()
  course: string;

  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsNotEmpty()
  @IsString()
  startTime: string;

  @IsNotEmpty()
  @IsString()
  endTime: string;

  @IsOptional()
  @IsObject()
  rubric?: {
    planificacion?: number;
    ambiente?: number;
    metodologia?: number;
    evaluacion?: number;
    dominio?: number;
  };

  @IsOptional()
  @IsString()
  comments?: string;

  @IsOptional()
  @IsString()
  agreements?: string;

  @IsOptional()
  @IsDateString()
  followUpDate?: string;

  @IsOptional()
  @IsBoolean()
  followUpCompleted?: boolean;
}
