import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaesExam, PaesExamStatus } from './entities/paes-exam.entity';
import { PaesResultSummary } from './entities/paes-result.entity';
import { CreatePaesExamDto } from './dto/create-paes-exam.dto';
import { UpdatePaesExamDto } from './dto/update-paes-exam.dto';
import { CreatePaesResultDto } from './dto/create-paes-result.dto';
import { UpdatePaesResultDto } from './dto/update-paes-result.dto';

@Injectable()
export class PaesService {
  constructor(
    @InjectRepository(PaesExam)
    private examRepository: Repository<PaesExam>,
    @InjectRepository(PaesResultSummary)
    private resultRepository: Repository<PaesResultSummary>,
  ) {}

  // Exams
  async createExam(userId: number, createExamDto: CreatePaesExamDto): Promise<PaesExam> {
    const exam = this.examRepository.create({
      ...createExamDto,
      userId,
    });
    return this.examRepository.save(exam);
  }

  async findAllExams(userId: number): Promise<PaesExam[]> {
    return this.examRepository.find({
      where: { userId },
      relations: ['results'],
      order: { datePlanned: 'DESC' },
    });
  }

  async findExam(id: number, userId: number): Promise<PaesExam> {
    const exam = await this.examRepository.findOne({
      where: { id, userId },
      relations: ['results'],
    });

    if (!exam) {
      throw new NotFoundException('Ensayo no encontrado');
    }

    return exam;
  }

  async updateExam(id: number, userId: number, updateExamDto: UpdatePaesExamDto): Promise<PaesExam> {
    const exam = await this.findExam(id, userId);
    Object.assign(exam, updateExamDto);
    return this.examRepository.save(exam);
  }

  async removeExam(id: number, userId: number): Promise<void> {
    const exam = await this.findExam(id, userId);
    await this.examRepository.remove(exam);
  }

  // Results
  async createResult(userId: number, createResultDto: CreatePaesResultDto): Promise<PaesResultSummary> {
    // Verificar que el examen existe y pertenece al usuario
    await this.findExam(createResultDto.examId, userId);

    const result = this.resultRepository.create(createResultDto);
    return this.resultRepository.save(result);
  }

  async findResultsByExam(examId: number, userId: number): Promise<PaesResultSummary[]> {
    // Verificar que el examen existe y pertenece al usuario
    await this.findExam(examId, userId);

    return this.resultRepository.find({
      where: { examId },
      order: { course: 'ASC' },
    });
  }

  async updateResult(id: number, userId: number, updateResultDto: UpdatePaesResultDto): Promise<PaesResultSummary> {
    const result = await this.resultRepository.findOne({
      where: { id },
      relations: ['exam'],
    });

    if (!result || result.exam.userId !== userId) {
      throw new NotFoundException('Resultado no encontrado');
    }

    Object.assign(result, updateResultDto);
    return this.resultRepository.save(result);
  }

  async removeResult(id: number, userId: number): Promise<void> {
    const result = await this.resultRepository.findOne({
      where: { id },
      relations: ['exam'],
    });

    if (!result || result.exam.userId !== userId) {
      throw new NotFoundException('Resultado no encontrado');
    }

    await this.resultRepository.remove(result);
  }

  // Statistics
  async getStatistics(userId: number): Promise<any> {
    const exams = await this.findAllExams(userId);

    const byType = exams.reduce((acc, exam) => {
      acc[exam.type] = (acc[exam.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const byStatus = exams.reduce((acc, exam) => {
      acc[exam.status] = (acc[exam.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalExams = exams.length;
    const examsAnalyzed = exams.filter(e => e.status === 'analyzed').length;
    const examsApplied = exams.filter(e =>
      e.status === 'applied' ||
      e.status === 'results_uploaded' ||
      e.status === 'analyzed'
    ).length;

    return {
      totalExams,
      examsApplied,
      examsAnalyzed,
      byType,
      byStatus,
    };
  }

  async getComparativeAnalysis(userId: number, type: string): Promise<any> {
    const exams = await this.examRepository.find({
      where: { userId, type: type as any, status: PaesExamStatus.ANALYZED },
      relations: ['results'],
      order: { dateApplied: 'ASC' },
    });

    const analysis = exams.map(exam => {
      const results = exam.results || [];
      const avgScores = results.map(r => r.avgScore).filter(s => s !== null && s !== undefined);

      const overallAvg = avgScores.length > 0
        ? avgScores.reduce((a, b) => a + b, 0) / avgScores.length
        : 0;

      return {
        examId: exam.id,
        examName: exam.name,
        dateApplied: exam.dateApplied,
        overallAvg: parseFloat(overallAvg.toFixed(2)),
        resultsByCourse: results.map(r => ({
          course: r.course,
          avgScore: r.avgScore,
          passRate: r.passRate,
        })),
      };
    });

    return {
      type,
      exams: analysis,
      totalExams: exams.length,
    };
  }
}
