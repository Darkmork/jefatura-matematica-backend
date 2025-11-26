import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum AssessmentType {
  PRUEBA = 'prueba',
  CONTROL = 'control',
  GUIA = 'guia',
  TAREA = 'tarea',
  PROYECTO = 'proyecto',
  OTHER = 'other',
}

@Entity('assessment_reviews')
export class AssessmentReview {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({
    type: 'text',
    enum: AssessmentType,
  })
  type: AssessmentType;

  @Column()
  course: string;

  @Column()
  teacher: string;

  @Column({ type: 'date' })
  submittedDate: string;

  @Column({ type: 'date', nullable: true })
  reviewedDate: string;

  @Column({ type: 'text', nullable: true })
  checklistJson: string; // JSON string con checklist de revisión

  @Column({ type: 'text', nullable: true })
  comments: string;

  @Column({ default: false })
  approved: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
