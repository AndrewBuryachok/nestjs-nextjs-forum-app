import { Module, ValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { addTransactionalDataSource } from 'typeorm-transactional';
import { MqttModule } from './features/mqtt/mqtt.module';
import { RedisModule } from './features/redis/redis.module';
import { AuthModule } from './features/auth/auth.module';
import { SantasModule } from './features/santas/santas.module';
import { UsersModule } from './features/users/users.module';
import { TownsModule } from './features/towns/towns.module';
import { ResidentsModule } from './features/residents/residents.module';
import { InvitationsModule } from './features/invitations/invitations.module';
import { ApplicationsModule } from './features/applications/applications.module';
import { CardsModule } from './features/cards/cards.module';
import { TransactionsModule } from './features/transactions/transactions.module';
import { PlotsModule } from './features/plots/plots.module';
import { RentsModule } from './features/rents/rents.module';
import { ShopsModule } from './features/shops/shops.module';
import { ProductsModule } from './features/products/products.module';
import { LockersModule } from './features/lockers/lockers.module';
import { OrdersModule } from './features/orders/orders.module';
import { ForumController } from './features/forum/forum.controller';
import { ModController } from './features/mod/mod.controller';
import { ForumService } from './features/forum/forum.service';
import { ModService } from './features/mod/mod.service';
import { AtGuard, RolesGuard } from './common/guards';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 5 }]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getOrThrow('DB_HOST'),
        port: +configService.getOrThrow('DB_PORT'),
        username: configService.getOrThrow('DB_USERNAME'),
        password: configService.getOrThrow('DB_PASSWORD'),
        database: configService.getOrThrow('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: true,
        ssl: { rejectUnauthorized: false },
      }),
      async dataSourceFactory(options) {
        if (!options) {
          throw new Error('Invalid options passed');
        }
        return addTransactionalDataSource(new DataSource(options));
      },
    }),
    MqttModule,
    RedisModule,
    AuthModule,
    SantasModule,
    UsersModule,
    TownsModule,
    ResidentsModule,
    InvitationsModule,
    ApplicationsModule,
    CardsModule,
    TransactionsModule,
    PlotsModule,
    RentsModule,
    ShopsModule,
    ProductsModule,
    LockersModule,
    OrdersModule,
  ],
  controllers: [ForumController, ModController],
  providers: [
    ForumService,
    ModService,
    { provide: APP_GUARD, useClass: AtGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({ transform: true, whitelist: true }),
    },
  ],
})
export class AppModule {}
