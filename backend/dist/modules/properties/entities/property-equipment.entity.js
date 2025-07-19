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
exports.PropertyEquipment = void 0;
const typeorm_1 = require("typeorm");
const property_entity_1 = require("./property.entity");
const equipment_type_entity_1 = require("../../admin/entities/equipment-type.entity");
let PropertyEquipment = class PropertyEquipment {
};
exports.PropertyEquipment = PropertyEquipment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], PropertyEquipment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => property_entity_1.Property, (property) => property.equipments, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "propertyId" }),
    __metadata("design:type", property_entity_1.Property)
], PropertyEquipment.prototype, "property", void 0);
__decorate([
    (0, typeorm_1.Column)("uuid"),
    __metadata("design:type", String)
], PropertyEquipment.prototype, "propertyId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => equipment_type_entity_1.EquipmentType, (equipmentType) => equipmentType.propertyEquipments, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "equipmentTypeId" }),
    __metadata("design:type", equipment_type_entity_1.EquipmentType)
], PropertyEquipment.prototype, "equipmentType", void 0);
__decorate([
    (0, typeorm_1.Column)("uuid"),
    __metadata("design:type", String)
], PropertyEquipment.prototype, "equipmentTypeId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], PropertyEquipment.prototype, "createdAt", void 0);
exports.PropertyEquipment = PropertyEquipment = __decorate([
    (0, typeorm_1.Entity)("property_equipments")
], PropertyEquipment);
//# sourceMappingURL=property-equipment.entity.js.map