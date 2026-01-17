import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateJobDescriptionDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(2)
  @IsOptional()
  description: string;

  @IsString()
  @IsOptional()
  fileUrl: string;
}

export class UpdateJobDescriptionDto extends CreateJobDescriptionDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}

export class QueryDto {
  @IsString()
  @IsOptional()
  search: string;

  @IsOptional()
  page: number;

  @IsOptional()
  limit: number;
}
