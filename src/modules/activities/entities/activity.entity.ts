import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum ActivityType {
  OBSERVATION = 'observation',
  REVIEW = 'review',
  MEETING = 'meeting',
  PAES = 'paes',
  REPLACEMENT = 'replacement',
  OTHER = 'other',
}

export enum ActivityStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

@Entity('activities')
export class Activity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'time', nullable: true })
  time: string;

  @Column({
    type: 'text',
    enum: ActivityType,
  })
  type: ActivityType;

  @Column({ nullable: true })
  course: string;

  @Column({ nullable: true })
  teacher: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'text',
    enum: ActivityStatus,
    default: ActivityStatus.PENDING,
  })
  status: ActivityStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
