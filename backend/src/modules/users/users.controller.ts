import { Controller, Get, Post, Patch, Delete, UseGuards, Request, Param, Body, Query } from "@nestjs/common"
import { UsersService } from "./users.service"
import type { CreateUserDto, UpdateUserDto, UpdateProfileDto } from "./dto/user.dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"      
import { RolesGuard } from "../auth/guards/roles.guard"
import { Roles } from "../../common/decorators/roles.decorator"
import { UserRole } from "./entities/user.entity"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"
import { Request as ExpressRequest } from 'express';

@ApiTags("users")
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  @Get()
  findAll(@Query('page') page = 1, @Query('limit') limit = 20, @Query('role') role?: UserRole) {
    return this.usersService.findAll(page, limit, role);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get("profile")
  getProfile(@Request() req: ExpressRequest) {
    return this.usersService.findById((req as any).user.id);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Patch("profile")
  updateProfile(@Request() req: ExpressRequest, @Body() updateProfileDto: UpdateProfileDto) {
    return this.usersService.updateProfile((req as any).user.id, updateProfileDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  @Get("search")
  search(@Query('query') query: string, @Query('role') role?: UserRole) {
    return this.usersService.search(query, role);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.usersService.findById(id, (req as any).user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @Request() req: ExpressRequest) {
    return this.usersService.update(id, updateUserDto, (req as any).user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Patch(':id/role')
  updateRole(@Param('id') id: string, @Body() roleDto: { role: UserRole }, @Request() req: ExpressRequest) {
    return this.usersService.updateRole(id, roleDto.role, (req as any).user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() statusDto: { isActive: boolean }, @Request() req: ExpressRequest) {
    return this.usersService.updateStatus(id, statusDto.isActive, (req as any).user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.usersService.remove(id, (req as any).user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get(':id/properties')
  getUserProperties(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.usersService.getUserProperties(id, (req as any).user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get(':id/bookings')
  getUserBookings(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.usersService.getUserBookings(id, (req as any).user);
  }

  @Get(':id/reviews')
  getUserReviews(@Param('id') id: string) {
    return this.usersService.getUserReviews(id);
  }
}
