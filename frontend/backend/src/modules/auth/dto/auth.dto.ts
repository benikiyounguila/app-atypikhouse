import { IsEmail, IsString, MinLength, MaxLength, IsEnum, IsOptional } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { UserRole } from "../../users/entities/user.entity"

export class LoginDto {
  @ApiProperty({ example: "user@example.com" })
  @IsEmail({}, { message: "Please provide a valid email address" })
  email: string

  @ApiProperty({ example: "password123" })
  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters long" })
  password: string
}

export class RegisterDto {
  @ApiProperty({ example: "John" })
  @IsString()
  @MinLength(2, { message: "First name must be at least 2 characters long" })
  @MaxLength(50, { message: "First name must not exceed 50 characters" })
  firstName: string

  @ApiProperty({ example: "Doe" })
  @IsString()
  @MinLength(2, { message: "Last name must be at least 2 characters long" })
  @MaxLength(50, { message: "Last name must not exceed 50 characters" })
  lastName: string

  @ApiProperty({ example: "user@example.com" })
  @IsEmail({}, { message: "Please provide a valid email address" })
  email: string

  @ApiProperty({ example: "password123" })
  @IsString()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @MaxLength(128, { message: "Password must not exceed 128 characters" })
  password: string

  @ApiProperty({ example: "+33123456789" })
  @IsString()
  @IsOptional()
  phone?: string

  @ApiProperty({ enum: UserRole, example: UserRole.TENANT })
  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole = UserRole.TENANT
}
