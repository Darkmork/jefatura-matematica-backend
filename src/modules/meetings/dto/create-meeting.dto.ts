import { IsNotEmpty, IsString, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { MeetingType } from '../entities/meeting.entity';

export class CreateMeetingDto {
  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsNotEmpty()
  @IsString()
  time: string;

  @IsNotEmpty()
  @IsEnum(MeetingType)
  type: MeetingType;

  @IsOptional()
  @IsString()
  participants?: string;

  @IsOptional()
  @IsString()
  topics?: string;

  @IsOptional()
  @IsString()
  agreements?: string;
}
