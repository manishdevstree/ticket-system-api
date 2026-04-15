/* eslint-disable prettier/prettier */
// modules/users/dto/create-user.dto.ts
import { IsString, IsIn } from 'class-validator';
import { Role } from '../users.service';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsString()
  @IsIn(['admin', 'agent', 'user'])
  role: any;

  @IsString()
  password: string;

}
