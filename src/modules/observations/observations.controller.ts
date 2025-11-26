import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ObservationsService } from './observations.service';
import { CreateObservationDto } from './dto/create-observation.dto';
import { UpdateObservationDto } from './dto/update-observation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('observations')
@UseGuards(JwtAuthGuard)
export class ObservationsController {
  constructor(private readonly observationsService: ObservationsService) {}

  @Post()
  create(@Request() req, @Body() createObservationDto: CreateObservationDto) {
    return this.observationsService.create(req.user.userId, createObservationDto);
  }

  @Get()
  findAll(
    @Request() req,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    if (startDate && endDate) {
      return this.observationsService.findByDateRange(req.user.userId, startDate, endDate);
    }
    return this.observationsService.findAll(req.user.userId);
  }

  @Get('stats')
  getStatistics(@Request() req, @Query('month') month?: string) {
    return this.observationsService.getStatistics(req.user.userId, month);
  }

  @Get('teacher/:name')
  findByTeacher(@Request() req, @Param('name') name: string) {
    return this.observationsService.findByTeacher(req.user.userId, name);
  }

  @Get('course/:course')
  findByCourse(@Request() req, @Param('course') course: string) {
    return this.observationsService.findByCourse(req.user.userId, course);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.observationsService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateObservationDto: UpdateObservationDto,
  ) {
    return this.observationsService.update(+id, req.user.userId, updateObservationDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.observationsService.remove(+id, req.user.userId);
  }
}
