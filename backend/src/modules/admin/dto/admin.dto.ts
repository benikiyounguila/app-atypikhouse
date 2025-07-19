import { IsString, IsOptional, IsBoolean, IsEnum, IsNumber, Min } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { PropertyType } from "../../properties/entities/property.entity"

export class CreateEquipmentTypeDto {
  @ApiProperty({ example: "Piscine" })
  @IsString()
  name: string

  @ApiProperty({ example: "Piscine privée chauffée" })
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty({ example: "🏊" })
  @IsString()
  @IsOptional()
  icon?: string

  @ApiProperty({ example: "wellness" })
  @IsString()
  @IsOptional()
  category?: string
}

export class UpdateEquipmentTypeDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  icon?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  category?: string

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean
}

export class CreateDynamicFieldTypeDto {
  @ApiProperty({ example: "Nombre d'étages" })
  @IsString()
  name: string

  @ApiProperty({ enum: ["text", "numeric", "boolean"] })
  @IsEnum(["text", "numeric", "boolean"])
  fieldType: "text" | "numeric" | "boolean"

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isRequired?: boolean = false

  @ApiProperty({ enum: PropertyType })
  @IsEnum(PropertyType)
  propertyType: PropertyType

  @ApiProperty({ example: "Nombre d'étages de la construction" })
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  displayOrder?: number = 0
}

export class UpdateDynamicFieldTypeDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string

  @ApiProperty()
  @IsEnum(["text", "numeric", "boolean"])
  @IsOptional()
  fieldType?: "text" | "numeric" | "boolean"

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isRequired?: boolean

  @ApiProperty()
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @IsOptional()
  displayOrder?: number

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean
}
