import { IsString, IsNumber, IsDateString, IsUUID, IsOptional, Min, IsEnum, IsInt } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { BookingStatus } from "../entities/booking.entity"

export class CreateBookingDto {
  @ApiProperty()
  @IsString()
  propertyId: string;

  @ApiProperty({ example: "2024-06-15" })
  @IsDateString()
  checkInDate: string;

  @ApiProperty({ example: "2024-06-18" })
  @IsDateString()
  checkOutDate: string;

  @ApiProperty({ example: 2, minimum: 1 })
  @IsNumber()
  @Min(1, { message: "Le nombre de voyageurs doit être au moins 1" })
  numberOfGuests: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  specialRequests?: string;
}

export class UpdateBookingDto {
  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  checkInDate?: string

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  checkOutDate?: string

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @IsOptional()
  numberOfGuests?: number

  @ApiProperty({ enum: BookingStatus, required: false })
  @IsEnum(BookingStatus)
  @IsOptional()
  status?: BookingStatus

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  specialRequests?: string

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  paymentIntentId?: string
}

export class BookingSearchDto {
  @ApiProperty({ required: false })
  @IsEnum(BookingStatus)
  @IsOptional()
  status?: BookingStatus

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  propertyId?: string

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  tenantId?: string

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  startDate?: string

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  endDate?: string
}
