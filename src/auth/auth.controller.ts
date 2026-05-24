
import {
  Controller,
  Post,
  Body,
  Get,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: '����������� ������������' })
  @ApiResponse({ status: 201, description: '������������ ������' })
  @ApiResponse({ status: 400, description: '������� ��������' })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: '���� � �������' })
  @ApiResponse({ status: 200, description: '�������� ����' })
  @ApiResponse({ status: 401, description: '�� ������������' })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '�������� ������� �������� ������������' })
  @ApiResponse({ status: 200, description: '������� ������������' })
  getProfile(@Request() req) {
    return req.user;
  }
}

