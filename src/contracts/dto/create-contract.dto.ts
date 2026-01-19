import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateContractDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  fileUrl: string;
}
