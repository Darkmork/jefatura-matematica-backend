import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activity } from './entities/activity.entity';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';

@Injectable()
export class ActivitiesService {
  constructor(
    @InjectRepository(Activity)
    private activityRepository: Repository<Activity>,
  ) {}

  async create(userId: number, createActivityDto: CreateActivityDto): Promise<Activity> {
    const activity = this.activityRepository.create({
      ...createActivityDto,
      userId,
    });
    return this.activityRepository.save(activity);
  }

  async findAll(userId: number): Promise<Activity[]> {
    return this.activityRepository.find({
      where: { userId },
      order: { date: 'DESC', time: 'DESC' },
    });
  }

  async findOne(id: number, userId: number): Promise<Activity> {
    const activity = await this.activityRepository.findOne({
      where: { id, userId },
    });
    if (!activity) {
      throw new NotFoundException('Actividad no encontrada');
    }
    return activity;
  }

  async update(id: number, userId: number, updateActivityDto: UpdateActivityDto): Promise<Activity> {
    const activity = await this.findOne(id, userId);
    Object.assign(activity, updateActivityDto);
    return this.activityRepository.save(activity);
  }

  async remove(id: number, userId: number): Promise<void> {
    const activity = await this.findOne(id, userId);
    await this.activityRepository.remove(activity);
  }

  async findByDateRange(userId: number, startDate: string, endDate: string): Promise<Activity[]> {
    return this.activityRepository
      .createQueryBuilder('activity')
      .where('activity.userId = :userId', { userId })
      .andWhere('activity.date >= :startDate', { startDate })
      .andWhere('activity.date <= :endDate', { endDate })
      .orderBy('activity.date', 'DESC')
      .addOrderBy('activity.time', 'DESC')
      .getMany();
  }

  async countByType(userId: number, month?: string): Promise<any> {
    const query = this.activityRepository
      .createQueryBuilder('activity')
      .select('activity.type', 'type')
      .addSelect('COUNT(*)', 'count')
      .where('activity.userId = :userId', { userId })
      .groupBy('activity.type');

    if (month) {
      query.andWhere("strftime('%Y-%m', activity.date) = :month", { month });
    }

    return query.getRawMany();
  }
}
