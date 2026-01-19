import { PartialType } from '@nestjs/swagger';
import { IsString, IsOptional, MinLength, IsIn } from 'class-validator';
import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
export class CreateContractDto {
  @ApiProperty({
    description: 'Nhập tên hợp đồng ',
    example: 'Hợp đồng lao động',
  })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiPropertyOptional({
    description: 'Nhập mô tả hợp đồng ',
    example: 'Hợp đồng lao động',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Nhập link file hợp đồng ',
    example: 'http://example.com/contract.pdf',
  })
  @IsString()
  fileUrl: string;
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
export class UpdateContractDto extends PartialType(CreateContractDto) {}
