import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { PaesResultSummary } from './paes-result.entity';

export enum PaesExamType {
  M1 = 'M1',
  M2 = 'M2',
}

export enum PaesExamStatus {
  PLANNED = 'planned',
  SENT_TO_PRINT = 'sent_to_print',
  APPLIED = 'applied',
  RESULTS_UPLOADED = 'results_uploaded',
  ANALYZED = 'analyzed',
}

@Entity('paes_exams')
export class PaesExam {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({
    type: 'text',
    enum: PaesExamType,
  })
  type: PaesExamType;

  @Column()
  name: string; // "Ensayo 1 - M1", etc.

  @Column({ nullable: true })
  editorial: string;

  @Column({ type: 'date', nullable: true })
  datePlanned: string;

  @Column({ type: 'date', nullable: true })
  dateApplied: string;

  @Column({
    type: 'text',
    enum: PaesExamStatus,
    default: PaesExamStatus.PLANNED,
  })
  status: PaesExamStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @OneToMany(() => PaesResultSummary, (result) => result.exam)
  results: PaesResultSummary[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
