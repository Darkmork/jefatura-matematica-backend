import { IsNotEmpty, IsString, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { ActivityType, ActivityStatus } from '../entities/activity.entity';

export class CreateActivityDto {
  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  time?: string;

  @IsNotEmpty()
  @IsEnum(ActivityType)
  type: ActivityType;

  @IsOptional()
  @IsString()
  course?: string;

  @IsOptional()
  @IsString()
  teacher?: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsOptional()
  @IsEnum(ActivityStatus)
  status?: ActivityStatus;
}
