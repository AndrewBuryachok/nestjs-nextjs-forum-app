import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { MqttService } from './mqtt.service';

@Module({
  imports: [UsersModule],
  providers: [MqttService],
})
export class MqttModule {}
