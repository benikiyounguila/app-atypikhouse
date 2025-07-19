import { Module } from "@nestjs/common"
import { ConfigModule, ConfigService } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { ThrottlerModule } from "@nestjs/throttler"
import { AuthModule } from "./modules/auth/auth.module"
import { UsersModule } from "./modules/users/users.module"
import { PropertiesModule } from "./modules/properties/properties.module"
import { BookingsModule } from "./modules/bookings/bookings.module"
import { PaymentsModule } from "./modules/payments/payments.module"     
import { ReviewsModule } from "./modules/reviews/reviews.module"   
import { NotificationsModule } from "./modules/notifications/notifications.module"
import { AdminModule } from "./modules/admin/admin.module"
import { ServeStaticModule } from "@nestjs/serve-static"   
import { join } from "path"     
import { Reflector } from '@nestjs/core';


@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, "..", "public"), 
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: "mysql",
        host: configService.get("DB_HOST"),
        port: configService.get("DB_PORT"),
        username: configService.get("DB_USERNAME"),
        password: configService.get("DB_PASSWORD"),
        database: configService.get("DB_NAME"),
        entities: [__dirname + "/**/*.entity{.ts,.js}"],
        // synchronize: configService.get("NODE_ENV") === "development",
        synchronize: true,
        charset: "utf8mb4",
        timezone: "Z",
      }),
      inject: [ConfigService],
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
      },
    ]),
    AuthModule,
    UsersModule,
    PropertiesModule,
    BookingsModule,
    PaymentsModule,
    ReviewsModule,
    NotificationsModule,
    AdminModule,
  ],
  providers: [Reflector],
})
export class AppModule {}
