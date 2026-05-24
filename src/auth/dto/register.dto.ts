import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    example: 'admin@test.com',
    description: 'Email ????????????',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: '??????',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({
    example: 'John Doe',
    description: '??? ????????????',
  })
  @IsOptional()
  @IsString()
  name?: string;
}