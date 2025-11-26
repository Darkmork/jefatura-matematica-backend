import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { AssessmentsService } from './assessments.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('assessments')
@UseGuards(JwtAuthGuard)
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  @Post()
  create(@Request() req, @Body() createAssessmentDto: CreateAssessmentDto) {
    return this.assessmentsService.create(req.user.userId, createAssessmentDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.assessmentsService.findAll(req.user.userId);
  }

  @Get('stats')
  getStatistics(@Request() req, @Query('month') month?: string) {
    return this.assessmentsService.getStatistics(req.user.userId, month);
  }

  @Get('pending')
  findPending(@Request() req) {
    return this.assessmentsService.findPending(req.user.userId);
  }

  @Get('teacher/:name')
  findByTeacher(@Request() req, @Param('name') name: string) {
    return this.assessmentsService.findByTeacher(req.user.userId, name);
  }

  @Get('course/:course')
  findByCourse(@Request() req, @Param('course') course: string) {
    return this.assessmentsService.findByCourse(req.user.userId, course);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.assessmentsService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateAssessmentDto: UpdateAssessmentDto) {
    return this.assessmentsService.update(+id, req.user.userId, updateAssessmentDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.assessmentsService.remove(+id, req.user.userId);
  }
}
