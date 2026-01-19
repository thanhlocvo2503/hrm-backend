import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
export class QueryDto {
  @ApiPropertyOptional({
    description: 'Tìm kiếm theo tên',
    example: 'bao',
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
}
