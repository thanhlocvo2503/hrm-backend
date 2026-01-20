import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateDepartmentDto {
  @ApiProperty({
    description: 'Tên phòng ban',
    example: 'Phòng IT',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Mô tả',
    example: 'IT',
  })
  @IsString()
  @IsOptional()
  description: string;
}
