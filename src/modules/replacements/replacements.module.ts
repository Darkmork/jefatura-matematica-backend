import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Absence } from './entities/absence.entity';
import { Replacement } from './entities/replacement.entity';
import { ReplacementsService } from './replacements.service';
import { ReplacementsController } from './replacements.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Absence, Replacement])],
  controllers: [ReplacementsController],
  providers: [ReplacementsService],
})
export class ReplacementsModule {}
