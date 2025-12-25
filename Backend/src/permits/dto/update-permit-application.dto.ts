import { IsEmail, IsOptional, IsString, IsEnum } from 'class-validator';
import { ApplicationStatus } from '../entities/permit-application.entity';

export class UpdatePermitApplicationDto {
  @IsOptional()
  @IsString()
  applicant_name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  applicant_email?: string;

  @IsOptional()
  @IsString()
  permit_type?: string;

  @IsOptional()
  @IsEnum(ApplicationStatus)
  application_status?: ApplicationStatus;
}
