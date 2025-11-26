import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { AssessmentReview } from './entities/assessment.entity';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';

@Injectable()
export class AssessmentsService {
  constructor(
    @InjectRepository(AssessmentReview)
    private assessmentRepository: Repository<AssessmentReview>,
  ) {}

  async create(userId: number, createAssessmentDto: CreateAssessmentDto): Promise<AssessmentReview> {
    const checklistJson = createAssessmentDto.checklist
      ? JSON.stringify(createAssessmentDto.checklist)
      : null;

    const assessment = this.assessmentRepository.create({
      ...createAssessmentDto,
      checklistJson,
      userId,
    });

    return this.assessmentRepository.save(assessment);
  }

  async findAll(userId: number): Promise<AssessmentReview[]> {
    const assessments = await this.assessmentRepository.find({
      where: { userId },
      order: { submittedDate: 'DESC' },
    });

    return assessments.map(assessment => this.parseChecklist(assessment));
  }

  async findOne(id: number, userId: number): Promise<AssessmentReview> {
    const assessment = await this.assessmentRepository.findOne({
      where: { id, userId },
    });

    if (!assessment) {
      throw new NotFoundException('Evaluación no encontrada');
    }

    return this.parseChecklist(assessment);
  }

  async update(id: number, userId: number, updateAssessmentDto: UpdateAssessmentDto): Promise<AssessmentReview> {
    const assessment = await this.findOne(id, userId);

    const checklistJson = updateAssessmentDto.checklist
      ? JSON.stringify(updateAssessmentDto.checklist)
      : assessment.checklistJson;

    Object.assign(assessment, {
      ...updateAssessmentDto,
      checklistJson,
    });

    const saved = await this.assessmentRepository.save(assessment);
    return this.parseChecklist(saved);
  }

  async remove(id: number, userId: number): Promise<void> {
    const assessment = await this.findOne(id, userId);
    await this.assessmentRepository.remove(assessment);
  }

  async findByTeacher(userId: number, teacher: string): Promise<AssessmentReview[]> {
    const assessments = await this.assessmentRepository.find({
      where: { userId, teacher: Like(`%${teacher}%`) },
      order: { submittedDate: 'DESC' },
    });

    return assessments.map(assessment => this.parseChecklist(assessment));
  }

  async findByCourse(userId: number, course: string): Promise<AssessmentReview[]> {
    const assessments = await this.assessmentRepository.find({
      where: { userId, course: Like(`%${course}%`) },
      order: { submittedDate: 'DESC' },
    });

    return assessments.map(assessment => this.parseChecklist(assessment));
  }

  async findPending(userId: number): Promise<AssessmentReview[]> {
    const assessments = await this.assessmentRepository.find({
      where: { userId, approved: false },
      order: { submittedDate: 'DESC' },
    });

    return assessments.map(assessment => this.parseChecklist(assessment));
  }

  async getStatistics(userId: number, month?: string): Promise<any> {
    const query = this.assessmentRepository
      .createQueryBuilder('assessment')
      .where('assessment.userId = :userId', { userId });

    if (month) {
      query.andWhere("strftime('%Y-%m', assessment.submittedDate) = :month", { month });
    }

    const assessments = await query.getMany();

    const byType = assessments.reduce((acc, assessment) => {
      acc[assessment.type] = (acc[assessment.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const byTeacher = assessments.reduce((acc, assessment) => {
      acc[assessment.teacher] = (acc[assessment.teacher] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const approved = assessments.filter(a => a.approved).length;
    const pending = assessments.filter(a => !a.approved).length;
    const avgReviewTime = this.calculateAverageReviewTime(assessments);

    return {
      total: assessments.length,
      approved,
      pending,
      byType,
      byTeacher,
      avgReviewTime,
    };
  }

  private parseChecklist(assessment: AssessmentReview): any {
    return {
      ...assessment,
      checklist: assessment.checklistJson ? JSON.parse(assessment.checklistJson) : null,
    };
  }

  private calculateAverageReviewTime(assessments: AssessmentReview[]): number {
    const reviewedAssessments = assessments.filter(a => a.reviewedDate);
    if (reviewedAssessments.length === 0) return 0;

    const totalDays = reviewedAssessments.reduce((acc, assessment) => {
      const submitted = new Date(assessment.submittedDate);
      const reviewed = new Date(assessment.reviewedDate);
      const diffTime = Math.abs(reviewed.getTime() - submitted.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return acc + diffDays;
    }, 0);

    return Math.round(totalDays / reviewedAssessments.length);
  }
}
