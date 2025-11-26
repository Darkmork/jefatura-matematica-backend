import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { PaesExam } from './paes-exam.entity';

@Entity('paes_result_summaries')
export class PaesResultSummary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  examId: number;

  @ManyToOne(() => PaesExam, (exam) => exam.results, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'examId' })
  exam: PaesExam;

  @Column()
  course: string;

  @Column({ type: 'float', nullable: true })
  avgScore: number;

  @Column({ type: 'float', nullable: true })
  minScore: number;

  @Column({ type: 'float', nullable: true })
  maxScore: number;

  @Column({ type: 'float', nullable: true })
  passRate: number; // Porcentaje de aprobación

  @Column({ nullable: true })
  link: string; // Link a resultados detallados

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
