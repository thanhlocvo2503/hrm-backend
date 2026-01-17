import { ApiPropertyOptional, OmitType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateJobDescriptionDto {
  @ApiPropertyOptional({
    description: 'Nhập tên job',
    example: 'developer',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @ApiPropertyOptional({
    description: 'Nhập mô tả job',
    example: 'developer',
  })
  @IsString()
  @MinLength(2)
  @IsOptional()
  description: string;

  @ApiPropertyOptional({
    description: 'Nhập link file',
    example: 'developer',
  })
  @IsString()
  @IsOptional()
  fileUrl: string;
}

export class UpdateJobDescriptionDto extends OmitType(CreateJobDescriptionDto, [
  'name',
]) {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}

export class QueryDto {
  @ApiPropertyOptional({
    description: 'Tìm kiếm theo tên nghiệp vụ',
    example: 'developer',
  })
  @IsString()
  @IsOptional()
  search: string;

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
