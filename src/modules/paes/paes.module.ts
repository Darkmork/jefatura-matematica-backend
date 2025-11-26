import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaesExam } from './entities/paes-exam.entity';
import { PaesResultSummary } from './entities/paes-result.entity';
import { PaesService } from './paes.service';
import { PaesController } from './paes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PaesExam, PaesResultSummary])],
  controllers: [PaesController],
  providers: [PaesService],
})
export class PaesModule {}
