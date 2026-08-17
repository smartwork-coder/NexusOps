import { IsString, IsNotEmpty, IsArray, IsOptional, IsEnum, IsEmail } from 'class-validator';
import { OrganizationArchetype } from '../schemas/organization.schema';

export class CreateOrganizationDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  @IsEnum(['STARTER', 'GROWTH', 'ENTERPRISE', 'ENTERPRISE_TRIAL'])
  plan: string;

  @IsEnum(OrganizationArchetype)
  @IsOptional()
  archetype?: OrganizationArchetype;

  @IsArray()
  @IsOptional()
  teams?: string[];

  @IsArray()
  @IsOptional()
  @IsEmail({}, { each: true })
  invitedEmails?: string[];
}
