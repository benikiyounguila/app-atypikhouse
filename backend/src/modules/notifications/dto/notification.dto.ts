import { IsString, IsUUID, IsEnum, IsOptional } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

export class CreateNotificationDto {
  @ApiProperty()
  @IsUUID()
  userId: string

  @ApiProperty({ example: "Nouvelle réservation" })
  @IsString()
  title: string

  @ApiProperty({ example: "Vous avez reçu une nouvelle réservation" })
  @IsString()
  message: string

  @ApiProperty({ enum: ["booking", "payment", "review", "system", "property", "user"] })
  @IsEnum(["booking", "payment", "review", "system", "property", "user"])
  type: "booking" | "payment" | "review" | "system" | "property" | "user"

  @ApiProperty()
  @IsUUID()
  @IsOptional()
  relatedId?: string
}
