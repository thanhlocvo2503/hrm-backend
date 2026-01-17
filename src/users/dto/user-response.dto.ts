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
  password: string; // dù entity có thì cũng không trả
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
