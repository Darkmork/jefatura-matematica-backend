import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { MeetingsService } from './meetings.service';
import { CreateMeetingDto } from './dto/create-meeting.dto';
import { UpdateMeetingDto } from './dto/update-meeting.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MeetingType } from './entities/meeting.entity';

@Controller('meetings')
@UseGuards(JwtAuthGuard)
export class MeetingsController {
  constructor(private readonly meetingsService: MeetingsService) {}

  @Post()
  create(@Request() req, @Body() createMeetingDto: CreateMeetingDto) {
    return this.meetingsService.create(req.user.userId, createMeetingDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.meetingsService.findAll(req.user.userId);
  }

  @Get('stats')
  getStatistics(@Request() req) {
    return this.meetingsService.getStatistics(req.user.userId);
  }

  @Get('upcoming')
  findUpcoming(@Request() req) {
    return this.meetingsService.findUpcoming(req.user.userId);
  }

  @Get('past')
  findPast(@Request() req) {
    return this.meetingsService.findPast(req.user.userId);
  }

  @Get('type/:type')
  findByType(@Request() req, @Param('type') type: MeetingType) {
    return this.meetingsService.findByType(req.user.userId, type);
  }

  @Get('range')
  findByDateRange(
    @Request() req,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.meetingsService.findByDateRange(req.user.userId, startDate, endDate);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.meetingsService.findOne(req.user.userId, +id);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateMeetingDto: UpdateMeetingDto,
  ) {
    return this.meetingsService.update(req.user.userId, +id, updateMeetingDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.meetingsService.remove(req.user.userId, +id);
  }
}
