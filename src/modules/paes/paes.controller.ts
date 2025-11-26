import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { PaesService } from './paes.service';
import { CreatePaesExamDto } from './dto/create-paes-exam.dto';
import { UpdatePaesExamDto } from './dto/update-paes-exam.dto';
import { CreatePaesResultDto } from './dto/create-paes-result.dto';
import { UpdatePaesResultDto } from './dto/update-paes-result.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('paes')
@UseGuards(JwtAuthGuard)
export class PaesController {
  constructor(private readonly paesService: PaesService) {}

  // Exams
  @Post('exams')
  createExam(@Request() req, @Body() createExamDto: CreatePaesExamDto) {
    return this.paesService.createExam(req.user.userId, createExamDto);
  }

  @Get('exams')
  findAllExams(@Request() req) {
    return this.paesService.findAllExams(req.user.userId);
  }

  @Get('exams/stats')
  getStatistics(@Request() req) {
    return this.paesService.getStatistics(req.user.userId);
  }

  @Get('exams/analysis/:type')
  getComparativeAnalysis(@Request() req, @Param('type') type: string) {
    return this.paesService.getComparativeAnalysis(req.user.userId, type);
  }

  @Get('exams/:id')
  findExam(@Request() req, @Param('id') id: string) {
    return this.paesService.findExam(+id, req.user.userId);
  }

  @Patch('exams/:id')
  updateExam(@Request() req, @Param('id') id: string, @Body() updateExamDto: UpdatePaesExamDto) {
    return this.paesService.updateExam(+id, req.user.userId, updateExamDto);
  }

  @Delete('exams/:id')
  removeExam(@Request() req, @Param('id') id: string) {
    return this.paesService.removeExam(+id, req.user.userId);
  }

  // Results
  @Post('results')
  createResult(@Request() req, @Body() createResultDto: CreatePaesResultDto) {
    return this.paesService.createResult(req.user.userId, createResultDto);
  }

  @Get('results/exam/:examId')
  findResultsByExam(@Request() req, @Param('examId') examId: string) {
    return this.paesService.findResultsByExam(+examId, req.user.userId);
  }

  @Patch('results/:id')
  updateResult(@Request() req, @Param('id') id: string, @Body() updateResultDto: UpdatePaesResultDto) {
    return this.paesService.updateResult(+id, req.user.userId, updateResultDto);
  }

  @Delete('results/:id')
  removeResult(@Request() req, @Param('id') id: string) {
    return this.paesService.removeResult(+id, req.user.userId);
  }
}
