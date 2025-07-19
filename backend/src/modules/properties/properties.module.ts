import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { Property } from './entities/property.entity';
import { PropertyDynamicField } from './entities/property-dynamic-field.entity';
import { EquipmentType } from '../admin/entities/equipment-type.entity';
import { DynamicFieldType } from '../admin/entities/dynamic-field-type.entity';
import { ReviewsModule } from '../reviews/reviews.module';
import { UsersModule } from '../users/users.module';
import { PaymentsModule } from '../payments/payments.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [TypeOrmModule.forFeature([Property, PropertyDynamicField, EquipmentType, DynamicFieldType]),
    ReviewsModule,
    UsersModule,
    PaymentsModule,
    NotificationsModule,
    AuthModule,
  ],
  controllers: [PropertiesController],
  providers: [PropertiesService],
  exports: [PropertiesService],
  })
export class PropertiesModule {}