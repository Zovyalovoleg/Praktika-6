import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'admin@test.com',
    description: 'Email ????????????',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: '??????',
  })
  @IsString()
  password: string;
}