import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Town } from './town.entity';
import { TownChunk } from './town-chunk.entity';
import { UsersModule } from '../users/users.module';
import { ResidentsModule } from '../residents/residents.module';
import { TownsController } from './towns.controller';
import { TownsService } from './towns.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Town, TownChunk]),
    UsersModule,
    forwardRef(() => ResidentsModule),
  ],
  controllers: [TownsController],
  providers: [TownsService],
  exports: [TownsService],
})
export class TownsModule {}
