"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyAvailabilityDto = exports.PropertySearchDto = exports.UpdatePropertyDto = exports.CreatePropertyDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const property_entity_1 = require("../entities/property.entity");
class CreatePropertyDto {
}
exports.CreatePropertyDto = CreatePropertyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Cabane dans les arbres magique" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(5, { message: "Le titre doit contenir au moins 5 caractères" }),
    (0, class_validator_1.MaxLength)(100, { message: "Le titre ne peut pas dépasser 100 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Une magnifique cabane perchée dans un chêne centenaire..." }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(50, { message: "La description doit contenir au moins 50 caractères" }),
    (0, class_validator_1.MaxLength)(2000, { message: "La description ne peut pas dépasser 2000 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: property_entity_1.PropertyType, example: property_entity_1.PropertyType.TREEHOUSE }),
    (0, class_validator_1.IsEnum)(property_entity_1.PropertyType),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 120.0, minimum: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1, { message: "Le prix par nuit doit être au moins 1€" }),
    (0, class_validator_1.Max)(10000, { message: "Le prix par nuit ne peut pas dépasser 10000€" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "pricePerNight", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 4, minimum: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1, { message: "Le nombre maximum de voyageurs doit être au moins 1" }),
    (0, class_validator_1.Max)(20, { message: "Le nombre maximum de voyageurs ne peut pas dépasser 20" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "maxGuests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, minimum: 0 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0, { message: "Le nombre de chambres ne peut pas être négatif" }),
    (0, class_validator_1.Max)(10, { message: "Le nombre de chambres ne peut pas dépasser 10" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "bedrooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, minimum: 0 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0, { message: "Le nombre de salles de bain ne peut pas être négatif" }),
    (0, class_validator_1.Max)(10, { message: "Le nombre de salles de bain ne peut pas dépasser 10" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "bathrooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "123 Chemin de la Forêt" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(5, { message: "L'adresse doit contenir au moins 5 caractères" }),
    (0, class_validator_1.MaxLength)(200, { message: "L'adresse ne peut pas dépasser 200 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Fontainebleau" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: "La ville doit contenir au moins 2 caractères" }),
    (0, class_validator_1.MaxLength)(100, { message: "La ville ne peut pas dépasser 100 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "77300" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(4, { message: "Le code postal doit contenir au moins 4 caractères" }),
    (0, class_validator_1.MaxLength)(10, { message: "Le code postal ne peut pas dépasser 10 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "postalCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "France" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: "Le pays doit contenir au moins 2 caractères" }),
    (0, class_validator_1.MaxLength)(100, { message: "Le pays ne peut pas dépasser 100 caractères" }),
    __metadata("design:type", String)
], CreatePropertyDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 48.4084 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(-90, { message: "La latitude doit être comprise entre -90 et 90" }),
    (0, class_validator_1.Max)(90, { message: "La latitude doit être comprise entre -90 et 90" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2.7019 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(-180, { message: "La longitude doit être comprise entre -180 et 180" }),
    (0, class_validator_1.Max)(180, { message: "La longitude doit être comprise entre -180 et 180" }),
    __metadata("design:type", Number)
], CreatePropertyDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)("4", { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreatePropertyDto.prototype, "equipmentIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, type: [Object] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreatePropertyDto.prototype, "dynamicFields", void 0);
class UpdatePropertyDto {
}
exports.UpdatePropertyDto = UpdatePropertyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(5),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(50),
    (0, class_validator_1.MaxLength)(2000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: property_entity_1.PropertyType, required: false }),
    (0, class_validator_1.IsEnum)(property_entity_1.PropertyType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "pricePerNight", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(20),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "maxGuests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "bedrooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "bathrooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(5),
    (0, class_validator_1.MaxLength)(200),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(4),
    (0, class_validator_1.MaxLength)(10),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "postalCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(-90),
    (0, class_validator_1.Max)(90),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(-180),
    (0, class_validator_1.Max)(180),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePropertyDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: property_entity_1.PropertyStatus, required: false }),
    (0, class_validator_1.IsEnum)(property_entity_1.PropertyStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdatePropertyDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdatePropertyDto.prototype, "isAvailable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)("4", { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdatePropertyDto.prototype, "equipmentIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, type: [Object] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdatePropertyDto.prototype, "dynamicFields", void 0);
class PropertySearchDto {
}
exports.PropertySearchDto = PropertySearchDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PropertySearchDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: property_entity_1.PropertyType, required: false }),
    (0, class_validator_1.IsEnum)(property_entity_1.PropertyType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PropertySearchDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PropertySearchDto.prototype, "minPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PropertySearchDto.prototype, "maxPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PropertySearchDto.prototype, "minGuests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PropertySearchDto.prototype, "checkIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PropertySearchDto.prototype, "checkOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)("4", { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], PropertySearchDto.prototype, "equipmentIds", void 0);
class PropertyAvailabilityDto {
}
exports.PropertyAvailabilityDto = PropertyAvailabilityDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-06-15" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PropertyAvailabilityDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PropertyAvailabilityDto.prototype, "isAvailable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 150.0 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PropertyAvailabilityDto.prototype, "priceOverride", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: "Maintenance" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PropertyAvailabilityDto.prototype, "reason", void 0);
//# sourceMappingURL=property.dto.js.map