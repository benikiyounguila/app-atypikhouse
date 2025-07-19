import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from '../users/entities/user.entity';
import { Property } from '../properties/entities/property.entity';
import { Booking } from '../bookings/entities/booking.entity';
import { EquipmentType } from './entities/equipment-type.entity';
import { DynamicFieldType } from './entities/dynamic-field-type.entity';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [TypeOrmModule.forFeature([User, Property, Booking, EquipmentType, DynamicFieldType]), NotificationsModule],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
  })
export class AdminModule {}