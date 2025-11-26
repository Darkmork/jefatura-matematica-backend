import { IsNotEmpty, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateAbsenceDto {
  @IsNotEmpty()
  @IsString()
  teacher: string;

  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
