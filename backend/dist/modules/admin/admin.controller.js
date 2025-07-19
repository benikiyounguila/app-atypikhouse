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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const admin_service_1 = require("./admin.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const user_entity_1 = require("../users/entities/user.entity");
const swagger_1 = require("@nestjs/swagger");
const admin_dto_1 = require("./dto/admin.dto");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    getAllUsers(page = 1, limit = 20, role) {
        return this.adminService.getAllUsers(page, limit, role);
    }
    updateUserRole(id, roleDto, req) {
        return this.adminService.updateUserRole(id, roleDto.role, req.user);
    }
    updateUserStatus(id, statusDto, req) {
        return this.adminService.updateUserStatus(id, statusDto.isActive, req.user);
    }
    getAllProperties(page = 1, limit = 20, status) {
        return this.adminService.getAllProperties(page, limit, status);
    }
    updatePropertyStatus(id, statusDto, req) {
        return this.adminService.updatePropertyStatus(id, statusDto.status, statusDto.reason, req.user);
    }
    getAllEquipmentTypes() {
        return this.adminService.getAllEquipmentTypes();
    }
    createEquipmentType(createEquipmentTypeDto, req) {
        return this.adminService.createEquipmentType(createEquipmentTypeDto, req.user);
    }
    updateEquipmentType(id, updateEquipmentTypeDto, req) {
        return this.adminService.updateEquipmentType(id, updateEquipmentTypeDto, req.user);
    }
    deleteEquipmentType(id, req) {
        return this.adminService.deleteEquipmentType(id, req.user);
    }
    getAllDynamicFieldTypes(propertyType) {
        return this.adminService.getAllDynamicFieldTypes(propertyType);
    }
    createDynamicFieldType(createDynamicFieldTypeDto, req) {
        return this.adminService.createDynamicFieldType(createDynamicFieldTypeDto, req.user);
    }
    updateDynamicFieldType(id, updateDynamicFieldTypeDto, req) {
        return this.adminService.updateDynamicFieldType(id, updateDynamicFieldTypeDto, req.user);
    }
    deleteDynamicFieldType(id, req) {
        return this.adminService.deleteDynamicFieldType(id, req.user);
    }
    getDashboardStats(req) {
        return this.adminService.getDashboardStats(req.user);
    }
    getBookingReports(startDate, endDate) {
        return this.adminService.getBookingReports(startDate, endDate);
    }
    getRevenueReports(startDate, endDate) {
        return this.adminService.getRevenueReports(startDate, endDate);
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.Get)("users"),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllUsers", null);
__decorate([
    (0, common_1.Patch)("users/:id/role"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateUserRole", null);
__decorate([
    (0, common_1.Patch)("users/:id/status"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateUserStatus", null);
__decorate([
    (0, common_1.Get)("properties"),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllProperties", null);
__decorate([
    (0, common_1.Patch)("properties/:id/status"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updatePropertyStatus", null);
__decorate([
    (0, common_1.Get)("equipment-types"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllEquipmentTypes", null);
__decorate([
    (0, common_1.Post)("equipment-types"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.CreateEquipmentTypeDto, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "createEquipmentType", null);
__decorate([
    (0, common_1.Patch)("equipment-types/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, admin_dto_1.UpdateEquipmentTypeDto, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateEquipmentType", null);
__decorate([
    (0, common_1.Delete)("equipment-types/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "deleteEquipmentType", null);
__decorate([
    (0, common_1.Get)("dynamic-field-types"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllDynamicFieldTypes", null);
__decorate([
    (0, common_1.Post)("dynamic-field-types"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.CreateDynamicFieldTypeDto, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "createDynamicFieldType", null);
__decorate([
    (0, common_1.Patch)("dynamic-field-types/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, admin_dto_1.UpdateDynamicFieldTypeDto, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateDynamicFieldType", null);
__decorate([
    (0, common_1.Delete)("dynamic-field-types/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "deleteDynamicFieldType", null);
__decorate([
    (0, common_1.Get)("dashboard"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getDashboardStats", null);
__decorate([
    (0, common_1.Get)("reports/bookings"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getBookingReports", null);
__decorate([
    (0, common_1.Get)("reports/revenue"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getRevenueReports", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)("admin"),
    (0, common_1.Controller)("admin"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map