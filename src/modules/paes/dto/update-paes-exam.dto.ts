import { PartialType } from '@nestjs/mapped-types';
import { CreatePaesExamDto } from './create-paes-exam.dto';

export class UpdatePaesExamDto extends PartialType(CreatePaesExamDto) {}
