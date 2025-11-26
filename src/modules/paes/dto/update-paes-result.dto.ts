import { PartialType } from '@nestjs/mapped-types';
import { CreatePaesResultDto } from './create-paes-result.dto';

export class UpdatePaesResultDto extends PartialType(CreatePaesResultDto) {}
