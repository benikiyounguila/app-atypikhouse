import {
  IsString,
  IsNumber,
  IsEnum,
  IsArray,
  IsOptional,
  Min,
  Max,
  MinLength,
  MaxLength,
  IsBoolean,
  IsUUID,
} from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { PropertyType, PropertyStatus } from "../entities/property.entity"

export class CreatePropertyDto {
  @ApiProperty({ example: "Cabane dans les arbres magique" })
  @IsString()
  @MinLength(5, { message: "Le titre doit contenir au moins 5 caractères" })
  @MaxLength(100, { message: "Le titre ne peut pas dépasser 100 caractères" })
  title: string

  @ApiProperty({ example: "Une magnifique cabane perchée dans un chêne centenaire..." })
  @IsString()
  @MinLength(50, { message: "La description doit contenir au moins 50 caractères" })
  @MaxLength(2000, { message: "La description ne peut pas dépasser 2000 caractères" })
  description: string

  @ApiProperty({ enum: PropertyType, example: PropertyType.TREEHOUSE })
  @IsEnum(PropertyType)
  type: PropertyType

  @ApiProperty({ example: 120.0, minimum: 1 })
  @IsNumber()
  @Min(1, { message: "Le prix par nuit doit être au moins 1€" })
  @Max(10000, { message: "Le prix par nuit ne peut pas dépasser 10000€" })
  pricePerNight: number

  @ApiProperty({ example: 4, minimum: 1 })
  @IsNumber()
  @Min(1, { message: "Le nombre maximum de voyageurs doit être au moins 1" })
  @Max(20, { message: "Le nombre maximum de voyageurs ne peut pas dépasser 20" })
  maxGuests: number

  @ApiProperty({ example: 1, minimum: 0 })
  @IsNumber()
  @Min(0, { message: "Le nombre de chambres ne peut pas être négatif" })
  @Max(10, { message: "Le nombre de chambres ne peut pas dépasser 10" })
  bedrooms: number

  @ApiProperty({ example: 1, minimum: 0 })
  @IsNumber()
  @Min(0, { message: "Le nombre de salles de bain ne peut pas être négatif" })
  @Max(10, { message: "Le nombre de salles de bain ne peut pas dépasser 10" })
  bathrooms: number

  @ApiProperty({ example: "123 Chemin de la Forêt" })
  @IsString()
  @MinLength(5, { message: "L'adresse doit contenir au moins 5 caractères" })
  @MaxLength(200, { message: "L'adresse ne peut pas dépasser 200 caractères" })
  address: string

  @ApiProperty({ example: "Fontainebleau" })
  @IsString()
  @MinLength(2, { message: "La ville doit contenir au moins 2 caractères" })
  @MaxLength(100, { message: "La ville ne peut pas dépasser 100 caractères" })
  city: string

  @ApiProperty({ example: "77300" })
  @IsString()
  @MinLength(4, { message: "Le code postal doit contenir au moins 4 caractères" })
  @MaxLength(10, { message: "Le code postal ne peut pas dépasser 10 caractères" })
  postalCode: string

  @ApiProperty({ example: "France" })
  @IsString()
  @MinLength(2, { message: "Le pays doit contenir au moins 2 caractères" })
  @MaxLength(100, { message: "Le pays ne peut pas dépasser 100 caractères" })
  country: string

  @ApiProperty({ example: 48.4084 })
  @IsNumber()
  @Min(-90, { message: "La latitude doit être comprise entre -90 et 90" })
  @Max(90, { message: "La latitude doit être comprise entre -90 et 90" })
  latitude: number

  @ApiProperty({ example: 2.7019 })
  @IsNumber()
  @Min(-180, { message: "La longitude doit être comprise entre -180 et 180" })
  @Max(180, { message: "La longitude doit être comprise entre -180 et 180" })
  longitude: number

  @ApiProperty({ required: false, type: [String] })
  @IsArray()
  @IsUUID("4", { each: true })
  @IsOptional()
  equipmentIds?: string[]

  @ApiProperty({ required: false, type: [Object] })
  @IsArray()
  @IsOptional()
  dynamicFields?: Array<{
    fieldTypeId: string
    value: string | number | boolean
  }>
}

export class UpdatePropertyDto {
  @ApiProperty({ required: false })
  @IsString()
  @MinLength(5)
  @MaxLength(100)
  @IsOptional()
  title?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(50)
  @MaxLength(2000)
  @IsOptional()
  description?: string

  @ApiProperty({ enum: PropertyType, required: false })
  @IsEnum(PropertyType)
  @IsOptional()
  type?: PropertyType

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @Max(10000)
  @IsOptional()
  pricePerNight?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @Max(20)
  @IsOptional()
  maxGuests?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(0)
  @Max(10)
  @IsOptional()
  bedrooms?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(0)
  @Max(10)
  @IsOptional()
  bathrooms?: number

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  @IsOptional()
  address?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @IsOptional()
  city?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(4)
  @MaxLength(10)
  @IsOptional()
  postalCode?: string

  @ApiProperty({ required: false })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @IsOptional()
  country?: string

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(-90)
  @Max(90)
  @IsOptional()
  latitude?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(-180)
  @Max(180)
  @IsOptional()
  longitude?: number

  @ApiProperty({ enum: PropertyStatus, required: false })
  @IsEnum(PropertyStatus)
  @IsOptional()
  status?: PropertyStatus

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean

  @ApiProperty({ required: false, type: [String] })
  @IsArray()
  @IsUUID("4", { each: true })
  @IsOptional()
  equipmentIds?: string[]

  @ApiProperty({ required: false, type: [Object] })
  @IsArray()
  @IsOptional()
  dynamicFields?: Array<{
    fieldTypeId: string
    value: string | number | boolean
  }>
}

export class PropertySearchDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  city?: string

  @ApiProperty({ enum: PropertyType, required: false })
  @IsEnum(PropertyType)
  @IsOptional()
  type?: PropertyType

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @IsOptional()
  minPrice?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @IsOptional()
  maxPrice?: number

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(1)
  @IsOptional()
  minGuests?: number

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  checkIn?: string

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  checkOut?: string

  @ApiProperty({ required: false, type: [String] })
  @IsArray()
  @IsUUID("4", { each: true })
  @IsOptional()
  equipmentIds?: string[]
}

export class PropertyAvailabilityDto {
  @ApiProperty({ example: "2024-06-15" })
  @IsString()
  date: string

  @ApiProperty({ example: true })
  @IsBoolean()
  isAvailable: boolean

  @ApiProperty({ required: false, example: 150.0 })
  @IsNumber()
  @Min(1)
  @IsOptional()
  priceOverride?: number

  @ApiProperty({ required: false, example: "Maintenance" })
  @IsString()
  @IsOptional()
  reason?: string
}
