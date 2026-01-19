import { ApiPropertyOptional, OmitType } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreatePerformanceDto {
  @ApiPropertyOptional({
    description: 'Nhập task',
    example: 'Implement ...',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  taskName: string;

  @ApiPropertyOptional({
    description: 'Nhập mô tả task',
    example: 'Implement ...',
  })
  @IsString()
  @MinLength(2)
  @IsOptional()
  taskDescription: string;

  @ApiPropertyOptional({
    description: 'Nhập ngày giao task',
    example: '2022-01-01',
  })
  @IsString()
  @IsOptional()
  assignDate: string;

  @ApiPropertyOptional({
    description: 'Nhập ngày dự kiến hoàn thành task',
    example: '2022-01-01',
  })
  @IsString()
  @IsOptional()
  estimateCompleteDate: string;

  @ApiPropertyOptional({
    description: 'Nhập ngày hoàn thanh task',
    example: '2022-01-01',
  })
  @IsString()
  @IsOptional()
  completeDate: string;

  @ApiPropertyOptional({
    description: 'Nhập hệ số task',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  efficiency: number;

  @ApiPropertyOptional({
    description: 'Nhập trạng thái task',
    example: 'Completed',
  })
  @IsString()
  @IsOptional()
  status: string;

  @ApiPropertyOptional({
    description: 'Nhập người nhận task',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  userId: number;
}

export class UpdatePerformanceDto extends OmitType(CreatePerformanceDto, [
  'taskName',
]) {
  @IsOptional()
  @IsString()
  @MinLength(2)
  taskName: string;
}

export class QueryDto {
  @ApiPropertyOptional({
    description: 'Tìm kiếm theo task',
    example: 'developer',
  })
  @IsString()
  @IsOptional()
  search: string;

  @ApiPropertyOptional({
    description: 'Tìm kiếm theo user',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  user: number;

  @ApiPropertyOptional({
    description: 'page',
    example: 1,
  })
  @IsOptional()
  page: number;

  @ApiPropertyOptional({
    description: 'limit',
    example: 10,
  })
  @IsOptional()
  limit: number;
}
