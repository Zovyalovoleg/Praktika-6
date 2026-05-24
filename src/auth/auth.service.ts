
import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  register(registerDto: RegisterDto) {
    // Stub implementation
    return { message: 'User registered', user: { email: registerDto.email } };
  }

  login(loginDto: LoginDto) {
    // Stub implementation
    return {
      access_token: 'stub-jwt-token',
      user: { email: loginDto.email },
    };
  }
}

