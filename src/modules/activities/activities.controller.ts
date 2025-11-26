import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('activities')
@UseGuards(JwtAuthGuard)
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Post()
  create(@Request() req, @Body() createActivityDto: CreateActivityDto) {
    return this.activitiesService.create(req.user.userId, createActivityDto);
  }

  @Get()
  findAll(@Request() req, @Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    if (startDate && endDate) {
      return this.activitiesService.findByDateRange(req.user.userId, startDate, endDate);
    }
    return this.activitiesService.findAll(req.user.userId);
  }

  @Get('stats')
  getStats(@Request() req, @Query('month') month?: string) {
    return this.activitiesService.countByType(req.user.userId, month);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.activitiesService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateActivityDto: UpdateActivityDto) {
    return this.activitiesService.update(+id, req.user.userId, updateActivityDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.activitiesService.remove(+id, req.user.userId);
  }
}
