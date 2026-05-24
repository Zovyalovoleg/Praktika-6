import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'user@test.com', description: 'Email користувача' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', description: 'Пароль', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ example: 'John Doe', description: "Ім'я користувача" })
  @IsOptional()
  @IsString()
  name?: string;
}
