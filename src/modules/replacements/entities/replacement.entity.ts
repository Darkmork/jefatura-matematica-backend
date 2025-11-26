import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Absence } from './absence.entity';

@Entity('replacements')
export class Replacement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  absenceId: number;

  @ManyToOne(() => Absence, (absence) => absence.replacements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'absenceId' })
  absence: Absence;

  @Column()
  block: number; // Módulo (1-8)

  @Column({ type: 'time' })
  startTime: string;

  @Column({ type: 'time' })
  endTime: string;

  @Column()
  course: string;

  @Column({ nullable: true })
  replacementTeacher: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
