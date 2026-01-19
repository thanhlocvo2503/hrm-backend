import { ApiProperty, ApiPropertyOptional, OmitType } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  MinLength,
  Min,
  IsIn,
  IsNotEmpty,
} from 'class-validator';

export class CreateTeamDto {
  @ApiProperty({
    example: 'Backend Team',
    description: 'Tên team',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  name: string;

  @ApiPropertyOptional({
    example: 'Team phụ trách backend services',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID phòng ban',
  })
  @IsOptional()
  departmentId?: number;

  @ApiPropertyOptional({
    example: 2,
    description: 'ID job description',
  })
  @IsOptional()
  jobDescriptionId?: number;
}

export class QueryTeamDto {
  @ApiPropertyOptional({
    description: 'page',
    example: 1,
  })
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'limit',
    example: 10,
  })
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional({
    example: 'backend',
    description: 'Tìm theo tên team',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 1,
  })
  @IsOptional()
  departmentId?: number;

  @ApiPropertyOptional({
    example: 2,
  })
  @IsOptional()
  jobDescription?: number;

  @ApiPropertyOptional({
    enum: ['createdAt', 'email', 'name'],
    default: 'createdAt',
  })
  @IsOptional()
  @IsString()
  sortBy?: 'createdAt' | 'email' | 'name' = 'createdAt';

  @ApiPropertyOptional({
    enum: ['asc', 'desc'],
    default: 'desc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'desc';
}

export class UpdateTeamDto extends OmitType(CreateTeamDto, ['name']) {
  @ApiProperty({
    example: 'Backend Team Updated',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}

export class PaginationMetaDto {
  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 100 })
  total: number;
}
