import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Santa } from './santa.entity';
import { SantasService } from './santas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Santa])],
  providers: [SantasService],
  exports: [SantasService],
})
export class SantasModule {}
