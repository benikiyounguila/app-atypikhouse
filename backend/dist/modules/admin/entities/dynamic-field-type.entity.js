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
exports.DynamicFieldType = void 0;
const typeorm_1 = require("typeorm");
const property_dynamic_field_entity_1 = require("../../properties/entities/property-dynamic-field.entity");
const property_type_enum_1 = require("../../properties/enums/property-type.enum");
let DynamicFieldType = class DynamicFieldType {
};
exports.DynamicFieldType = DynamicFieldType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100 }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: ["text", "numeric", "boolean"],
    }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "fieldType", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], DynamicFieldType.prototype, "isRequired", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: property_type_enum_1.PropertyType,
    }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "propertyType", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { nullable: true }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { nullable: true }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "options", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { nullable: true }),
    __metadata("design:type", String)
], DynamicFieldType.prototype, "validation", void 0);
__decorate([
    (0, typeorm_1.Column)("int", { default: 0 }),
    __metadata("design:type", Number)
], DynamicFieldType.prototype, "displayOrder", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], DynamicFieldType.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => property_dynamic_field_entity_1.PropertyDynamicField, (propertyDynamicField) => propertyDynamicField.fieldType),
    __metadata("design:type", Array)
], DynamicFieldType.prototype, "propertyDynamicFields", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], DynamicFieldType.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], DynamicFieldType.prototype, "updatedAt", void 0);
exports.DynamicFieldType = DynamicFieldType = __decorate([
    (0, typeorm_1.Entity)("dynamic_field_types")
], DynamicFieldType);
//# sourceMappingURL=dynamic-field-type.entity.js.map