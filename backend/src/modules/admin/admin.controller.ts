import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from "@nestjs/common"
import  { AdminService } from "./admin.service"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { RolesGuard } from "../auth/guards/roles.guard"
import  { UserRole } from "../users/entities/user.entity"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"
import  {
  CreateEquipmentTypeDto,
  UpdateEquipmentTypeDto,
  CreateDynamicFieldTypeDto,
  UpdateDynamicFieldTypeDto,
} from "./dto/admin.dto"

@ApiTags("admin")
@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // Gestion des utilisateurs
  @Get("users")
  getAllUsers(@Query('page') page = 1, @Query('limit') limit = 20, @Query('role') role?: UserRole) {
    return this.adminService.getAllUsers(page, limit, role)
  }

  @Patch("users/:id/role")
  updateUserRole(@Param("id") id: string, @Body() roleDto: { role: UserRole }, @Request() req) {
    return this.adminService.updateUserRole(id, roleDto.role, req.user)
  }

  @Patch("users/:id/status")
  updateUserStatus(@Param("id") id: string, @Body() statusDto: { isActive: boolean }, @Request() req) {
    return this.adminService.updateUserStatus(id, statusDto.isActive, req.user)
  }

  // Gestion des propriétés
  @Get("properties")
  getAllProperties(@Query('page') page = 1, @Query('limit') limit = 20, @Query('status') status?: string) {
    return this.adminService.getAllProperties(page, limit, status)
  }

  @Patch("properties/:id/status")
  updatePropertyStatus(
    @Param("id") id: string,
    @Body() statusDto: { status: string; reason?: string },
    @Request() req,
  ) {
    return this.adminService.updatePropertyStatus(id, statusDto.status, statusDto.reason, req.user)
  }

  // Gestion des équipements
  @Get("equipment-types")
  getAllEquipmentTypes() {
    return this.adminService.getAllEquipmentTypes()
  }

  @Post("equipment-types")
  createEquipmentType(@Body() createEquipmentTypeDto: CreateEquipmentTypeDto, @Request() req) {
    return this.adminService.createEquipmentType(createEquipmentTypeDto, req.user)
  }

  @Patch("equipment-types/:id")
  updateEquipmentType(@Param("id") id: string, @Body() updateEquipmentTypeDto: UpdateEquipmentTypeDto, @Request() req) {
    return this.adminService.updateEquipmentType(id, updateEquipmentTypeDto, req.user)
  }

  @Delete("equipment-types/:id")
  deleteEquipmentType(@Param("id") id: string, @Request() req) {
    return this.adminService.deleteEquipmentType(id, req.user)
  }

  // Gestion des propriétés dynamiques
  @Get("dynamic-field-types")
  getAllDynamicFieldTypes(propertyType?: string) {
    return this.adminService.getAllDynamicFieldTypes(propertyType)
  }

  @Post("dynamic-field-types")
  createDynamicFieldType(@Body() createDynamicFieldTypeDto: CreateDynamicFieldTypeDto, @Request() req) {
    return this.adminService.createDynamicFieldType(createDynamicFieldTypeDto, req.user)
  }

  @Patch("dynamic-field-types/:id")
  updateDynamicFieldType(
    @Param("id") id: string,
    @Body() updateDynamicFieldTypeDto: UpdateDynamicFieldTypeDto,
    @Request() req,
  ) {
    return this.adminService.updateDynamicFieldType(id, updateDynamicFieldTypeDto, req.user)
  }

  @Delete("dynamic-field-types/:id")
  deleteDynamicFieldType(@Param("id") id: string, @Request() req) {
    return this.adminService.deleteDynamicFieldType(id, req.user)
  }

  // Statistiques
  @Get("dashboard")
  getDashboardStats(@Request() req) {
    return this.adminService.getDashboardStats(req.user)    
  }

  @Get("reports/bookings")
  getBookingReports(startDate: string, endDate: string) {
    return this.adminService.getBookingReports(startDate, endDate)
  }

  @Get("reports/revenue")
  getRevenueReports(startDate: string, endDate: string) {
    return this.adminService.getRevenueReports(startDate, endDate)
  }
}
