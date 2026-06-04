import { IsEnum, IsNotEmpty, IsOptional, MinLength } from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Kullanıcı adı boş olamaz' })
  username: string;

  @IsNotEmpty({ message: 'Şifre boş olamaz' })
  @MinLength(4, { message: 'Şifre en az 4 karakter olmalı' })
  password: string;

  @IsNotEmpty({ message: 'Ad soyad boş olamaz' })
  fullName: string;

  @IsOptional()
  @IsEnum(UserRole, { message: 'Rol sadece admin veya user olabilir' })
  role?: UserRole;
}