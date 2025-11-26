import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Observation } from './entities/observation.entity';
import { CreateObservationDto } from './dto/create-observation.dto';
import { UpdateObservationDto } from './dto/update-observation.dto';

@Injectable()
export class ObservationsService {
  constructor(
    @InjectRepository(Observation)
    private observationRepository: Repository<Observation>,
  ) {}

  async create(userId: number, createObservationDto: CreateObservationDto): Promise<Observation> {
    const rubricJson = createObservationDto.rubric
      ? JSON.stringify(createObservationDto.rubric)
      : null;

    const observation = this.observationRepository.create({
      ...createObservationDto,
      rubricJson,
      userId,
    });

    return this.observationRepository.save(observation);
  }

  async findAll(userId: number): Promise<Observation[]> {
    const observations = await this.observationRepository.find({
      where: { userId },
      order: { date: 'DESC', startTime: 'DESC' },
    });

    return observations.map(obs => this.parseRubric(obs));
  }

  async findOne(id: number, userId: number): Promise<Observation> {
    const observation = await this.observationRepository.findOne({
      where: { id, userId },
    });

    if (!observation) {
      throw new NotFoundException('Observación no encontrada');
    }

    return this.parseRubric(observation);
  }

  async update(id: number, userId: number, updateObservationDto: UpdateObservationDto): Promise<Observation> {
    const observation = await this.findOne(id, userId);

    const rubricJson = updateObservationDto.rubric
      ? JSON.stringify(updateObservationDto.rubric)
      : observation.rubricJson;

    Object.assign(observation, {
      ...updateObservationDto,
      rubricJson,
    });

    const saved = await this.observationRepository.save(observation);
    return this.parseRubric(saved);
  }

  async remove(id: number, userId: number): Promise<void> {
    const observation = await this.findOne(id, userId);
    await this.observationRepository.remove(observation);
  }

  async findByTeacher(userId: number, teacher: string): Promise<Observation[]> {
    const observations = await this.observationRepository.find({
      where: { userId, teacher: Like(`%${teacher}%`) },
      order: { date: 'DESC' },
    });

    return observations.map(obs => this.parseRubric(obs));
  }

  async findByCourse(userId: number, course: string): Promise<Observation[]> {
    const observations = await this.observationRepository.find({
      where: { userId, course: Like(`%${course}%`) },
      order: { date: 'DESC' },
    });

    return observations.map(obs => this.parseRubric(obs));
  }

  async findByDateRange(userId: number, startDate: string, endDate: string): Promise<Observation[]> {
    const observations = await this.observationRepository
      .createQueryBuilder('observation')
      .where('observation.userId = :userId', { userId })
      .andWhere('observation.date >= :startDate', { startDate })
      .andWhere('observation.date <= :endDate', { endDate })
      .orderBy('observation.date', 'DESC')
      .addOrderBy('observation.startTime', 'DESC')
      .getMany();

    return observations.map(obs => this.parseRubric(obs));
  }

  async getStatistics(userId: number, month?: string): Promise<any> {
    const query = this.observationRepository
      .createQueryBuilder('observation')
      .where('observation.userId = :userId', { userId });

    if (month) {
      query.andWhere("strftime('%Y-%m', observation.date) = :month", { month });
    }

    const observations = await query.getMany();

    // Estadísticas por profesor
    const byTeacher = observations.reduce((acc, obs) => {
      acc[obs.teacher] = (acc[obs.teacher] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Estadísticas por curso
    const byCourse = observations.reduce((acc, obs) => {
      acc[obs.course] = (acc[obs.course] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Promedio de rúbrica
    const rubricAverages = this.calculateRubricAverages(observations);

    return {
      total: observations.length,
      byTeacher,
      byCourse,
      rubricAverages,
      followUpPending: observations.filter(obs =>
        obs.followUpDate && !obs.followUpCompleted
      ).length,
    };
  }

  private parseRubric(observation: Observation): any {
    return {
      ...observation,
      rubric: observation.rubricJson ? JSON.parse(observation.rubricJson) : null,
    };
  }

  private calculateRubricAverages(observations: Observation[]): any {
    const rubrics = observations
      .map(obs => obs.rubricJson ? JSON.parse(obs.rubricJson) : null)
      .filter(rubric => rubric !== null);

    if (rubrics.length === 0) return null;

    const keys = ['planificacion', 'ambiente', 'metodologia', 'evaluacion', 'dominio'];
    const averages: any = {};

    keys.forEach(key => {
      const values = rubrics
        .map(r => r[key])
        .filter(v => v !== undefined && v !== null);

      if (values.length > 0) {
        averages[key] = values.reduce((a, b) => a + b, 0) / values.length;
      }
    });

    return averages;
  }
}
