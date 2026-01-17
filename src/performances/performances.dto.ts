import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreatePerformanceDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  taskName: string;

  @IsString()
  @MinLength(2)
  @IsOptional()
  taskDescription: string;

  @IsString()
  @IsOptional()
  assignDate: string;

  @IsString()
  @IsOptional()
  estimateCompleteDate: string;

  @IsString()
  @IsOptional()
  completeDate: string;

  @IsString()
  @IsOptional()
  status: string;

  @IsNumber()
  @IsOptional()
  userId: number;
}

export class UpdatePerformanceDto extends CreatePerformanceDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  taskName: string;
}

export class QueryDto {
  @IsString()
  @IsOptional()
  search: string;

  @IsNumber()
  @IsOptional()
  user: number;

  @IsOptional()
  page: number;

  @IsOptional()
  limit: number;
}
