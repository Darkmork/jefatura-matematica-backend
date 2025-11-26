import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Meeting, MeetingType } from './entities/meeting.entity';
import { CreateMeetingDto } from './dto/create-meeting.dto';
import { UpdateMeetingDto } from './dto/update-meeting.dto';

@Injectable()
export class MeetingsService {
  constructor(
    @InjectRepository(Meeting)
    private meetingsRepository: Repository<Meeting>,
  ) {}

  async create(userId: number, createMeetingDto: CreateMeetingDto): Promise<Meeting> {
    const meeting = this.meetingsRepository.create({
      ...createMeetingDto,
      userId,
    });
    return this.meetingsRepository.save(meeting);
  }

  async findAll(userId: number): Promise<Meeting[]> {
    return this.meetingsRepository.find({
      where: { userId },
      order: { date: 'DESC', time: 'DESC' },
    });
  }

  async findOne(userId: number, id: number): Promise<Meeting> {
    const meeting = await this.meetingsRepository.findOne({
      where: { id, userId },
    });
    if (!meeting) {
      throw new NotFoundException('Meeting not found');
    }
    return meeting;
  }

  async findByType(userId: number, type: MeetingType): Promise<Meeting[]> {
    return this.meetingsRepository.find({
      where: { userId, type },
      order: { date: 'DESC', time: 'DESC' },
    });
  }

  async findByDateRange(
    userId: number,
    startDate: string,
    endDate: string,
  ): Promise<Meeting[]> {
    return this.meetingsRepository.find({
      where: {
        userId,
        date: Between(startDate, endDate),
      },
      order: { date: 'ASC', time: 'ASC' },
    });
  }

  async findUpcoming(userId: number): Promise<Meeting[]> {
    const today = new Date().toISOString().split('T')[0];
    return this.meetingsRepository.find({
      where: {
        userId,
        date: MoreThanOrEqual(today),
      },
      order: { date: 'ASC', time: 'ASC' },
    });
  }

  async findPast(userId: number): Promise<Meeting[]> {
    const today = new Date().toISOString().split('T')[0];
    return this.meetingsRepository.find({
      where: {
        userId,
        date: LessThanOrEqual(today),
      },
      order: { date: 'DESC', time: 'DESC' },
    });
  }

  async getStatistics(userId: number) {
    const meetings = await this.meetingsRepository.find({
      where: { userId },
    });

    const total = meetings.length;

    const today = new Date().toISOString().split('T')[0];
    const upcoming = meetings.filter(m => m.date >= today).length;
    const past = meetings.filter(m => m.date < today).length;

    const byType = meetings.reduce((acc, meeting) => {
      acc[meeting.type] = (acc[meeting.type] || 0) + 1;
      return acc;
    }, {} as Record<MeetingType, number>);

    // Current month meetings
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
    const thisMonth = meetings.filter(m => m.date >= firstDay && m.date <= lastDay).length;

    return {
      total,
      upcoming,
      past,
      thisMonth,
      byType,
    };
  }

  async update(
    userId: number,
    id: number,
    updateMeetingDto: UpdateMeetingDto,
  ): Promise<Meeting> {
    const meeting = await this.findOne(userId, id);
    Object.assign(meeting, updateMeetingDto);
    return this.meetingsRepository.save(meeting);
  }

  async remove(userId: number, id: number): Promise<void> {
    const meeting = await this.findOne(userId, id);
    await this.meetingsRepository.remove(meeting);
  }
}
