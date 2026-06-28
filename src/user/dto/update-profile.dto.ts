import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(50)
  username?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  jobPosition?: string;
}
