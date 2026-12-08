import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rent } from './rent.entity';
import { CardsModule } from '../cards/cards.module';
import { RentsController } from './rents.controller';
import { RentsService } from './rents.service';

@Module({
  imports: [TypeOrmModule.forFeature([Rent]), CardsModule],
  controllers: [RentsController],
  providers: [RentsService],
  exports: [RentsService],
})
export class RentsModule {}
