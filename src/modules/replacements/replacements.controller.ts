import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ReplacementsService } from './replacements.service';
import { CreateAbsenceDto } from './dto/create-absence.dto';
import { CreateReplacementDto } from './dto/create-replacement.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('replacements')
@UseGuards(JwtAuthGuard)
export class ReplacementsController {
  constructor(private readonly replacementsService: ReplacementsService) {}

  // Absences
  @Post('absences')
  createAbsence(@Request() req, @Body() createAbsenceDto: CreateAbsenceDto) {
    return this.replacementsService.createAbsence(req.user.userId, createAbsenceDto);
  }

  @Get('absences')
  findAllAbsences(@Request() req) {
    return this.replacementsService.findAllAbsences(req.user.userId);
  }

  @Get('absences/:id')
  findAbsence(@Request() req, @Param('id') id: string) {
    return this.replacementsService.findAbsence(+id, req.user.userId);
  }

  @Delete('absences/:id')
  removeAbsence(@Request() req, @Param('id') id: string) {
    return this.replacementsService.removeAbsence(+id, req.user.userId);
  }

  // Replacements
  @Post()
  createReplacement(@Request() req, @Body() createReplacementDto: CreateReplacementDto) {
    return this.replacementsService.createReplacement(req.user.userId, createReplacementDto);
  }

  @Get()
  findAllReplacements(@Request() req) {
    return this.replacementsService.findAllReplacements(req.user.userId);
  }

  @Patch(':id')
  updateReplacement(@Request() req, @Param('id') id: string, @Body() data: any) {
    return this.replacementsService.updateReplacement(+id, req.user.userId, data);
  }

  @Delete(':id')
  removeReplacement(@Request() req, @Param('id') id: string) {
    return this.replacementsService.removeReplacement(+id, req.user.userId);
  }

  // Views
  @Get('by-date')
  findByDate(@Request() req, @Query('date') date: string) {
    return this.replacementsService.findReplacementsByDate(req.user.userId, date);
  }

  @Get('by-week')
  findByWeek(
    @Request() req,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.replacementsService.findReplacementsByWeek(req.user.userId, startDate, endDate);
  }
}
