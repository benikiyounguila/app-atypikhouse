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
exports.PropertyDynamicField = void 0;
const typeorm_1 = require("typeorm");
const property_entity_1 = require("./property.entity");
const dynamic_field_type_entity_1 = require("../../admin/entities/dynamic-field-type.entity");
let PropertyDynamicField = class PropertyDynamicField {
};
exports.PropertyDynamicField = PropertyDynamicField;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], PropertyDynamicField.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => property_entity_1.Property, (property) => property.dynamicFields, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "propertyId" }),
    __metadata("design:type", property_entity_1.Property)
], PropertyDynamicField.prototype, "property", void 0);
__decorate([
    (0, typeorm_1.Column)("uuid"),
    __metadata("design:type", String)
], PropertyDynamicField.prototype, "propertyId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dynamic_field_type_entity_1.DynamicFieldType, (fieldType) => fieldType.propertyDynamicFields, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "fieldTypeId" }),
    __metadata("design:type", dynamic_field_type_entity_1.DynamicFieldType)
], PropertyDynamicField.prototype, "fieldType", void 0);
__decorate([
    (0, typeorm_1.Column)("uuid"),
    __metadata("design:type", String)
], PropertyDynamicField.prototype, "fieldTypeId", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { nullable: true }),
    __metadata("design:type", String)
], PropertyDynamicField.prototype, "value", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], PropertyDynamicField.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], PropertyDynamicField.prototype, "updatedAt", void 0);
exports.PropertyDynamicField = PropertyDynamicField = __decorate([
    (0, typeorm_1.Entity)("property_dynamic_fields")
], PropertyDynamicField);
//# sourceMappingURL=property-dynamic-field.entity.js.map