import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

export type Role = 'admin' | 'agent' | 'user';

export interface User {
  id: number;
  name: string;
  role: Role;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];

  create(dto: CreateUserDto) {
    const user: User = {
      id: Date.now(),
      ...dto,
    };
    this.users.push(user);
    return user;
  }

  findAll() {
    return this.users;
  }
}
