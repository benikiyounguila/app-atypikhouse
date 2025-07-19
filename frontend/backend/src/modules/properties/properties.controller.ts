import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
  UseInterceptors,
  UploadedFiles,
} from "@nestjs/common"
import { FilesInterceptor } from "@nestjs/platform-express"
import type { PropertiesService } from "./properties.service"
import type { CreatePropertyDto, UpdatePropertyDto } from "./dto/property.dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { RolesGuard } from "../auth/guards/roles.guard"
import { Roles } from "../../common/decorators/roles.decorator"
import { UserRole } from "../users/entities/user.entity"
import { ApiTags, ApiBearerAuth, ApiConsumes } from "@nestjs/swagger"
import type { Express } from "express"

@ApiTags("properties")
@Controller("properties")
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  create(@Body() createPropertyDto: CreatePropertyDto, @Request() req) {
    return this.propertiesService.create(createPropertyDto, req.user)
  }

  @Get()
  findAll(@Query() filters: any) {
    return this.propertiesService.findAll(filters)
  }

  @Get("my-properties")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  findMyProperties(@Request() req) {
    return this.propertiesService.findByOwner(req.user.id)
  }

  @Get("search")
  search(@Query() searchParams: any) {
    return this.propertiesService.search(searchParams)
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.propertiesService.findOne(id)
  }

  @Get(":id/availability")
  getAvailability(@Param("id") id: string, @Query("startDate") startDate: string, @Query("endDate") endDate: string) {
    return this.propertiesService.getAvailability(id, startDate, endDate)
  }

  @Post(":id/availability")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  updateAvailability(@Param("id") id: string, @Body() availabilityDto: any, @Request() req) {
    return this.propertiesService.updateAvailability(id, availabilityDto, req.user)
  }

  @Post(":id/images")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  @UseInterceptors(FilesInterceptor("images", 10))
  @ApiConsumes("multipart/form-data")
  uploadImages(@Param("id") id: string, @UploadedFiles() files: Express.Multer.File[], @Request() req) {
    return this.propertiesService.uploadImages(id, files, req.user)
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  update(@Param("id") id: string, @Body() updatePropertyDto: UpdatePropertyDto, @Request() req) {
    return this.propertiesService.update(id, updatePropertyDto, req.user)
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiBearerAuth()
  remove(@Param("id") id: string, @Request() req) {
    return this.propertiesService.remove(id, req.user)
  }
}
