import { PartialType } from '@nestjs/mapped-types';
import { CreateContractDto } from './create-contract.dto';
// import { IsString, IsOptional, IsUrl, MinLength } from 'class-validator';

export class UpdateContractDto extends PartialType(CreateContractDto) {}
