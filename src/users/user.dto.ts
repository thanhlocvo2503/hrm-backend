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

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  teamId?: number;
}

export class QueryUserDto {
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
  @IsString()
  role?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  teamId?: number;

  @IsOptional()
  @IsString()
  sortBy?: 'createdAt' | 'email' | 'name' = 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'desc';
}

export class UpdateUserDto extends CreateUserDto {}

import { Exclude, Expose } from 'class-transformer';

export class UserResponseDto {
  @Expose()
  id: number;

  @Expose()
  email: string;

  @Expose()
  name?: string;

  @Expose()
  phone?: string;

  @Expose()
  role?: string;

  @Expose()
  teamId?: number;

  @Expose()
  createdAt: Date;

  @Exclude()
  password: string; 
}

export class PaginationMetaDto {
  page: number;
  limit: number;
  total: number;
}

export class UserListResponseDto {
  data: UserResponseDto[];
  meta: PaginationMetaDto;
}
