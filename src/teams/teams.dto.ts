import {
  IsEmail,
  IsOptional,
  IsString,
  IsInt,
  MinLength,
  Min,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Expose } from 'class-transformer';
import { UserResponseDto } from 'src/users/user.dto';
export class DepartmentResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  description: string;
}

export class JobDescriptionResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  description?: string;

  @Expose()
  fileUrl: string;

  @Expose()
  teamId?: number;
}

export class CreateTeamDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  departmentId: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  jobDescriptionId?: number;
}

export class QueryTeamDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  departmentId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  jobDescription?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  userId?: number;

  @IsOptional()
  @IsString()
  sortBy?: 'createdAt' | 'email' | 'name' = 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'desc';
}

export class UpdateTeamDto extends CreateTeamDto {}

export class TeamResponseDto {
  @Expose()
  id: number;

  @Expose()
  description?: string;

  @Expose()
  name?: string;

  @Expose()
  role?: string;

  @Expose()
  teamId?: number;

  @Expose()
  departmentId?: number;

  @Expose()
  createdAt: Date;

  @Expose()
  @Type(() => UserResponseDto)
  users?: UserResponseDto[];

  @Expose()
  @Type(() => DepartmentResponseDto)
  department?: DepartmentResponseDto;

  // 🔹 1-1 (optional)
  @Expose()
  @Type(() => JobDescriptionResponseDto)
  jobDescription?: JobDescriptionResponseDto;
}

export class PaginationMetaDto {
  page: number;
  limit: number;
  total: number;
}

export class TeamListResponseDto {
  data: TeamResponseDto[];
  meta: PaginationMetaDto;
}
