import { IsString, IsNumber, Min, Max, IsUUID, IsOptional, MinLength, MaxLength } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

export class CreateReviewDto {
  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  rating: number

  @ApiProperty({ example: "Séjour fantastique dans cette cabane magique !" })
  @IsString()
  @MinLength(10, { message: "Le commentaire doit contenir au moins 10 caractères" })
  @MaxLength(1000, { message: "Le commentaire ne peut pas dépasser 1000 caractères" })
  comment: string

  @ApiProperty()
  @IsUUID()
  propertyId: string

  @ApiProperty()
  @IsUUID()
  @IsOptional()
  bookingId?: string
}

export class UpdateReviewDto {
  @ApiProperty({ example: 4, minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  @IsOptional()
  rating?: number

  @ApiProperty()
  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  @IsOptional()
  comment?: string
}
