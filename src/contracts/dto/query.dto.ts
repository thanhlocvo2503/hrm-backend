import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';
export enum OrderEnum {
  asc = 'asc',
  desc = 'desc',
}
export class QueryDto {
  @ApiPropertyOptional({
    description: 'Tìm kiếm theo tên',
    example: 'hợp đồng',
  })
  @IsString()
  @IsOptional()
  name: string;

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
  @ApiPropertyOptional({
    enum: ['asc', 'desc'],
    default: 'asc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'asc';
}
