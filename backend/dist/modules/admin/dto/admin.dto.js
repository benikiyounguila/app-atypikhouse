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
exports.UpdateDynamicFieldTypeDto = exports.CreateDynamicFieldTypeDto = exports.UpdateEquipmentTypeDto = exports.CreateEquipmentTypeDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const property_entity_1 = require("../../properties/entities/property.entity");
class CreateEquipmentTypeDto {
}
exports.CreateEquipmentTypeDto = CreateEquipmentTypeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Piscine" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEquipmentTypeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Piscine privée chauffée" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEquipmentTypeDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "🏊" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEquipmentTypeDto.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "wellness" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEquipmentTypeDto.prototype, "category", void 0);
class UpdateEquipmentTypeDto {
}
exports.UpdateEquipmentTypeDto = UpdateEquipmentTypeDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateEquipmentTypeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateEquipmentTypeDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateEquipmentTypeDto.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateEquipmentTypeDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateEquipmentTypeDto.prototype, "isActive", void 0);
class CreateDynamicFieldTypeDto {
    constructor() {
        this.isRequired = false;
        this.displayOrder = 0;
    }
}
exports.CreateDynamicFieldTypeDto = CreateDynamicFieldTypeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Nombre d'étages" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDynamicFieldTypeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ["text", "numeric", "boolean"] }),
    (0, class_validator_1.IsEnum)(["text", "numeric", "boolean"]),
    __metadata("design:type", String)
], CreateDynamicFieldTypeDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateDynamicFieldTypeDto.prototype, "isRequired", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: property_entity_1.PropertyType }),
    (0, class_validator_1.IsEnum)(property_entity_1.PropertyType),
    __metadata("design:type", String)
], CreateDynamicFieldTypeDto.prototype, "propertyType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Nombre d'étages de la construction" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDynamicFieldTypeDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateDynamicFieldTypeDto.prototype, "displayOrder", void 0);
class UpdateDynamicFieldTypeDto {
}
exports.UpdateDynamicFieldTypeDto = UpdateDynamicFieldTypeDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateDynamicFieldTypeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsEnum)(["text", "numeric", "boolean"]),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateDynamicFieldTypeDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateDynamicFieldTypeDto.prototype, "isRequired", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateDynamicFieldTypeDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateDynamicFieldTypeDto.prototype, "displayOrder", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateDynamicFieldTypeDto.prototype, "isActive", void 0);
//# sourceMappingURL=admin.dto.js.map