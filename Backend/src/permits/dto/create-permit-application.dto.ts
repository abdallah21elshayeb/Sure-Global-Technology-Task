import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreatePermitApplicationDto {
  @IsNotEmpty({ message: 'Applicant name is required' })
  @IsString()
  applicant_name: string;

  @IsNotEmpty({ message: 'Applicant email is required' })
  @IsEmail({}, { message: 'Invalid email format' })
  applicant_email: string;

  @IsNotEmpty({ message: 'Permit type is required' })
  @IsString()
  permit_type: string;
}
