import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

export enum ApplicationStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

@Entity('permit_applications')
export class PermitApplication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  applicant_name: string;

  @Column({ type: 'varchar', length: 255 })
  applicant_email: string;

  @Column({ type: 'text' })
  permit_type: string;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.Pending,
  })
  application_status: ApplicationStatus;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  submitted_at: Date;
}
