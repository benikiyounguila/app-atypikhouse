"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertiesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const properties_service_1 = require("./properties.service");
const properties_controller_1 = require("./properties.controller");
const property_entity_1 = require("./entities/property.entity");
const property_dynamic_field_entity_1 = require("./entities/property-dynamic-field.entity");
const equipment_type_entity_1 = require("../admin/entities/equipment-type.entity");
const dynamic_field_type_entity_1 = require("../admin/entities/dynamic-field-type.entity");
const reviews_module_1 = require("../reviews/reviews.module");
const users_module_1 = require("../users/users.module");
const payments_module_1 = require("../payments/payments.module");
const notifications_module_1 = require("../notifications/notifications.module");
const auth_module_1 = require("../auth/auth.module");
let PropertiesModule = class PropertiesModule {
};
exports.PropertiesModule = PropertiesModule;
exports.PropertiesModule = PropertiesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([property_entity_1.Property, property_dynamic_field_entity_1.PropertyDynamicField, equipment_type_entity_1.EquipmentType, dynamic_field_type_entity_1.DynamicFieldType]),
            reviews_module_1.ReviewsModule,
            users_module_1.UsersModule,
            payments_module_1.PaymentsModule,
            notifications_module_1.NotificationsModule,
            auth_module_1.AuthModule,
        ],
        controllers: [properties_controller_1.PropertiesController],
        providers: [properties_service_1.PropertiesService],
        exports: [properties_service_1.PropertiesService],
    })
], PropertiesModule);
//# sourceMappingURL=properties.module.js.map