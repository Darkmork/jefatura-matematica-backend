import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum MeetingType {
  LEVEL = 'level', // Reunión de nivel
  DEPARTMENT = 'department', // Jefatura departamento
  UTP = 'utp',
  DIRECTION = 'direction',
  TEACHERS = 'teachers',
  OTHER = 'other',
}

@Entity('meetings')
export class Meeting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'time' })
  time: string;

  @Column({
    type: 'text',
    enum: MeetingType,
  })
  type: MeetingType;

  @Column({ type: 'text', nullable: true })
  participants: string; // Lista separada por comas o JSON

  @Column({ type: 'text', nullable: true })
  topics: string;

  @Column({ type: 'text', nullable: true })
  agreements: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
