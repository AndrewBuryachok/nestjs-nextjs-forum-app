import mqtt from 'mqtt';
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SchedulerRegistry } from '@nestjs/schedule';
import { UsersService } from '../users/users.service';
import { Notification } from '../../common/enums';

@Injectable()
export class MqttService implements OnModuleInit, OnModuleDestroy {
  private logger = new Logger(MqttService.name);

  private client: mqtt.MqttClient;

  constructor(
    private configService: ConfigService,
    private schedulerRegistry: SchedulerRegistry,
    private usersService: UsersService,
  ) {}

  onModuleInit() {
    this.client = mqtt.connect(this.configService.getOrThrow('MQTT_URL'), {
      protocolVersion: 5,
    });
    this.client.on('connect', async () => {
      this.logger.log('MQTT connect');
      try {
        await this.usersService.resetUsersOnline();
      } catch (error) {
        this.logger.error(error);
      }
      this.client.subscribe(
        `${this.configService.getOrThrow('MQTT_TOPIC')}/users/+`,
      );
    });
    this.client.on('offline', () => {
      this.logger.error('MQTT offline');
    });
    this.client.on('error', (error) => {
      this.logger.error(error.message);
    });
    this.client.on('message', async (topic, payload) => {
      try {
        const userId = Number(topic.split('/')[2]);
        const isOnline = !!payload.length;
        await this.usersService.setUserOnline(userId, isOnline);
      } catch (error) {
        this.logger.error(error);
      }
    });
  }

  onModuleDestroy() {
    this.client.end();
  }

  scheduleNotification(
    key: string,
    date: Date,
    fromUserId: number,
    toUserId: number,
    id: number,
    notification: Notification,
  ) {
    try {
      const delay = date.getTime() - Date.now();
      if (delay > 0 && delay < 24 * 24 * 60 * 60 * 1000) {
        const timeout = setTimeout(
          () =>
            this.publishNotification(fromUserId, toUserId, id, notification),
          delay,
        );
        this.schedulerRegistry.addTimeout(key, timeout);
        this.logger.debug(
          `Successfully scheduled notification ${key} at ${date.toISOString()}`,
        );
      }
    } catch (error) {
      this.logger.error(
        `Failed to schedule notification ${key} at ${date.toISOString()}`,
      );
      this.logger.error(error);
    }
  }

  unscheduleNotification(key: string) {
    try {
      if (this.schedulerRegistry.doesExist('timeout', key)) {
        this.schedulerRegistry.deleteTimeout(key);
        this.logger.debug(`Successfully unscheduled notification ${key}`);
      }
    } catch (error) {
      this.logger.error(`Failed to unschedule notification ${key}`);
      this.logger.error(error);
    }
  }

  publishNotification(
    fromUserId: number,
    toUserId: number,
    id: number,
    notification: Notification,
  ) {
    const [action, page] = String(notification).split(' ');
    this.publish(
      `notifications/${toUserId}/${page}/${id}/${action}/${fromUserId}`,
    );
  }

  unpublishNotification(
    fromUserId: number,
    toUserId: number,
    id: number,
    notification: Notification,
  ) {
    const [action, page] = String(notification).split(' ');
    this.unpublish(
      `notifications/${toUserId}/${page}/${id}/${action}/${fromUserId}`,
    );
  }

  private publish(topic: string) {
    this.client.publish(
      `${this.configService.getOrThrow('MQTT_TOPIC')}/${topic}`,
      new Date().toISOString(),
      { properties: { messageExpiryInterval: 3 * 24 * 60 * 60 }, retain: true },
    );
    this.logger.debug(`Successfully published topic ${topic}`);
  }

  private unpublish(topic: string) {
    this.client.publish(
      `${this.configService.getOrThrow('MQTT_TOPIC')}/${topic}`,
      '',
      { retain: true },
    );
    this.logger.debug(`Successfully unpublished topic ${topic}`);
  }
}
