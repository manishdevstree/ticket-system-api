import { Injectable } from '@nestjs/common';

// auth.service.ts
@Injectable()
export class AuthService {
  login() {
    return { message: 'login logic later' };
  }
}
