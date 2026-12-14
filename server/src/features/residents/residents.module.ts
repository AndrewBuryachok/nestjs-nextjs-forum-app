import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Resident } from './resident.entity';
import { UsersModule } from '../users/users.module';
import { TownsModule } from '../towns/towns.module';
import { ResidentsController } from './residents.controller';
import { ResidentsService } from './residents.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Resident]),
    UsersModule,
    forwardRef(() => TownsModule),
  ],
  controllers: [ResidentsController],
  providers: [ResidentsService],
  exports: [ResidentsService],
})
export class ResidentsModule {}
