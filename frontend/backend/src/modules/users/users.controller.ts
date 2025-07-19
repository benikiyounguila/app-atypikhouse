import { Controller, Get, Post, Patch, Delete, UseGuards, Request } from "@nestjs/common"
import type { UsersService } from "./users.service"
import type { CreateUserDto, UpdateUserDto, UpdateProfileDto } from "./dto/user.dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { RolesGuard } from "../auth/guards/roles.guard"
import { Roles } from "../../common/decorators/roles.decorator"
import { UserRole } from "./entities/user.entity"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"

@ApiTags("users")
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  create(createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto)
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  findAll(page = 1, limit = 20, role?: UserRole) {
    return this.usersService.findAll(page, limit, role)
  }

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getProfile(@Request() req) {
    return this.usersService.findById(req.user.id)
  }

  @Patch("profile")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateProfile(@Request() req, updateProfileDto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.id, updateProfileDto)
  }

  @Get("search")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  search(query: string, role?: UserRole) {
    return this.usersService.search(query, role)
  }

  @Get(":id")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  findOne(id: string, @Request() req) {
    return this.usersService.findById(id, req.user)
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  update(id: string, updateUserDto: UpdateUserDto, @Request() req) {
    return this.usersService.update(id, updateUserDto, req.user)
  }

  @Patch(":id/role")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  updateRole(id: string, roleDto: { role: UserRole }, @Request() req) {
    return this.usersService.updateRole(id, roleDto.role, req.user)
  }

  @Patch(":id/status")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  updateStatus(id: string, statusDto: { isActive: boolean }, @Request() req) {
    return this.usersService.updateStatus(id, statusDto.isActive, req.user)
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  remove(id: string, @Request() req) {
    return this.usersService.remove(id, req.user)
  }

  @Get(":id/properties")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getUserProperties(id: string, @Request() req) {
    return this.usersService.getUserProperties(id, req.user)
  }

  @Get(":id/bookings")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getUserBookings(id: string, @Request() req) {
    return this.usersService.getUserBookings(id, req.user)
  }

  @Get(":id/reviews")
  getUserReviews(id: string) {
    return this.usersService.getUserReviews(id)
  }
}
