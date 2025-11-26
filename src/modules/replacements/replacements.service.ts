import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Absence } from './entities/absence.entity';
import { Replacement } from './entities/replacement.entity';
import { CreateAbsenceDto } from './dto/create-absence.dto';
import { CreateReplacementDto } from './dto/create-replacement.dto';

@Injectable()
export class ReplacementsService {
  constructor(
    @InjectRepository(Absence)
    private absenceRepository: Repository<Absence>,
    @InjectRepository(Replacement)
    private replacementRepository: Repository<Replacement>,
  ) {}

  // Absences
  async createAbsence(userId: number, createAbsenceDto: CreateAbsenceDto): Promise<Absence> {
    const absence = this.absenceRepository.create({
      ...createAbsenceDto,
      userId,
    });
    return this.absenceRepository.save(absence);
  }

  async findAllAbsences(userId: number): Promise<Absence[]> {
    return this.absenceRepository.find({
      where: { userId },
      relations: ['replacements'],
      order: { date: 'DESC' },
    });
  }

  async findAbsence(id: number, userId: number): Promise<Absence> {
    const absence = await this.absenceRepository.findOne({
      where: { id, userId },
      relations: ['replacements'],
    });

    if (!absence) {
      throw new NotFoundException('Ausencia no encontrada');
    }

    return absence;
  }

  async removeAbsence(id: number, userId: number): Promise<void> {
    const absence = await this.findAbsence(id, userId);
    await this.absenceRepository.remove(absence);
  }

  // Replacements
  async createReplacement(userId: number, createReplacementDto: CreateReplacementDto): Promise<Replacement> {
    // Verificar que la ausencia existe y pertenece al usuario
    const absence = await this.findAbsence(createReplacementDto.absenceId, userId);

    const replacement = this.replacementRepository.create(createReplacementDto);
    return this.replacementRepository.save(replacement);
  }

  async findAllReplacements(userId: number): Promise<Replacement[]> {
    return this.replacementRepository
      .createQueryBuilder('replacement')
      .leftJoinAndSelect('replacement.absence', 'absence')
      .where('absence.userId = :userId', { userId })
      .orderBy('absence.date', 'DESC')
      .addOrderBy('replacement.block', 'ASC')
      .getMany();
  }

  async updateReplacement(id: number, userId: number, data: Partial<CreateReplacementDto>): Promise<Replacement> {
    const replacement = await this.replacementRepository
      .createQueryBuilder('replacement')
      .leftJoinAndSelect('replacement.absence', 'absence')
      .where('replacement.id = :id', { id })
      .andWhere('absence.userId = :userId', { userId })
      .getOne();

    if (!replacement) {
      throw new NotFoundException('Reemplazo no encontrado');
    }

    Object.assign(replacement, data);
    return this.replacementRepository.save(replacement);
  }

  async removeReplacement(id: number, userId: number): Promise<void> {
    const replacement = await this.replacementRepository
      .createQueryBuilder('replacement')
      .leftJoinAndSelect('replacement.absence', 'absence')
      .where('replacement.id = :id', { id })
      .andWhere('absence.userId = :userId', { userId })
      .getOne();

    if (!replacement) {
      throw new NotFoundException('Reemplazo no encontrado');
    }

    await this.replacementRepository.remove(replacement);
  }

  // Vista de reemplazos por fecha
  async findReplacementsByDate(userId: number, date: string): Promise<any> {
    const absences = await this.absenceRepository.find({
      where: { userId, date },
      relations: ['replacements'],
      order: { date: 'DESC' },
    });

    return absences.map(absence => ({
      ...absence,
      replacements: absence.replacements.sort((a, b) => a.block - b.block),
    }));
  }

  // Vista semanal
  async findReplacementsByWeek(userId: number, startDate: string, endDate: string): Promise<any> {
    const absences = await this.absenceRepository
      .createQueryBuilder('absence')
      .leftJoinAndSelect('absence.replacements', 'replacement')
      .where('absence.userId = :userId', { userId })
      .andWhere('absence.date >= :startDate', { startDate })
      .andWhere('absence.date <= :endDate', { endDate })
      .orderBy('absence.date', 'ASC')
      .addOrderBy('replacement.block', 'ASC')
      .getMany();

    return absences;
  }
}
