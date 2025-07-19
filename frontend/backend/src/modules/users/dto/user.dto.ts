import { IsEmail, IsString, MinLength, MaxLength, IsEnum, IsOptional, IsBoolean } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { UserRole } from "../entities/user.entity"

export class CreateUserDto {
  @ApiProperty({ example: "John" })
  @IsString()
  @MinLength(2, { message: "Le prénom doit contenir au moins 2 caractères" })
  @MaxLength(50, { message: "Le prénom ne peut pas dépasser 50 caractères" })
  firstName: string

  @ApiProperty({ example: "Doe" })
  @IsString()
  @MinLength(2, { message: "Le nom doit contenir au moins 2 caractères" })
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères" })
  lastName: string

  @ApiProperty({ example: "john.doe@example.com" })
  @IsEmail({}, { message: "Veuillez fournir une adresse email valide" })
  email: string

  @ApiProperty({ example: "password123" })
  @IsString()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(128, { message: "Le mot de passe ne peut pas dépasser 128 caractères" })
  password: string

  @ApiProperty({ example: "+33123456789", required: false })
  @IsOptional()
  @IsString()
  phone?: string

  @ApiProperty({ enum: UserRole, example: UserRole.TENANT })
  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole = UserRole.TENANT

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true

  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  isEmailVerified?: boolean = false
}

export class UpdateUserDto {
  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @IsOptional()
  firstName?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @IsOptional()
  lastName?: string

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  @IsOptional()
  password?: string

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  phone?: string

  @ApiProperty({ enum: UserRole, required: false })
  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isEmailVerified?: boolean

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  avatar?: string
}

export class UpdateProfileDto {
  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @IsOptional()
  firstName?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @IsOptional()
  lastName?: string

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  @IsOptional()
  password?: string

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  phone?: string

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  avatar?: string
}

export class ChangePasswordDto {
  @ApiProperty({ example: "currentPassword123" })
  @IsString()
  currentPassword: string

  @ApiProperty({ example: "newPassword123" })
  @IsString()
  @MinLength(8, { message: "Le nouveau mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(128, { message: "Le nouveau mot de passe ne peut pas dépasser 128 caractères" })
  newPassword: string

  @ApiProperty({ example: "newPassword123" })
  @IsString()
  confirmPassword: string
}

export class ForgotPasswordDto {
  @ApiProperty({ example: "user@example.com" })
  @IsEmail({}, { message: "Veuillez fournir une adresse email valide" })
  email: string
}

export class ResetPasswordDto {
  @ApiProperty({ example: "reset-token-here" })
  @IsString()
  token: string

  @ApiProperty({ example: "newPassword123" })
  @IsString()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(128, { message: "Le mot de passe ne peut pas dépasser 128 caractères" })
  password: string

  @ApiProperty({ example: "newPassword123" })
  @IsString()
  confirmPassword: string
}
