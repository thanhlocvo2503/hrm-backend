import { IsString, IsOptional, MinLength } from 'class-validator';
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
