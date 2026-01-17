import { BadRequestException } from '@nestjs/common';
import type { ValidationError } from 'class-validator';

type FieldErrors = Record<string, string>;

function toFieldErrors(
  errors: ValidationError[],
  parentPath = '',
): FieldErrors {
  const result: FieldErrors = {};

  for (const err of errors) {
    const path = parentPath ? `${parentPath}.${err.property}` : err.property;

    if (err.constraints) {
      result[path] = Object.values(err.constraints)[0];
    }

    if (err.children?.length) {
      Object.assign(result, toFieldErrors(err.children, path));
    }
  }

  return result;
}

export const validationExceptionFactory = (errors: ValidationError[]) => {
  const fieldErrors = toFieldErrors(errors);

  return new BadRequestException({
    statusCode: 400,
    message: fieldErrors,
  });
};

export type BaseResponseList<T> = BaseResponse<T> & Pagination;

export class BaseResponse<T> {
  data: T;
  error: Record<keyof T, string[]>;
  message: string; // Validation Excepiton
}

export class Pagination {
  page: number;
  limit: number;
  count: number; // total
}

export class BaseValidationException<T> extends BaseResponse<T> {
  //
}
