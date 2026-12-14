import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Application } from './application.entity';
import { MqttService } from '../mqtt/mqtt.service';
import { UsersService } from '../users/users.service';
import { TownsService } from '../towns/towns.service';
import { ResidentsService } from '../residents/residents.service';
import { User } from '../users/user.entity';
import { Town } from '../towns/town.entity';
import { CreateApplicationDto } from './application.dto';
import { ApplicationError } from './application-errors.enum';
import { Request, Response } from '../../common/interfaces';
import { Notification } from '../../common/enums';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
    private mqttService: MqttService,
    private usersService: UsersService,
    private townsService: TownsService,
    private residentsService: ResidentsService,
  ) {}

  async getSentApplications(
    myId: number,
    req: Request,
  ): Promise<Response<Town>> {
    const applications = await this.applicationsRepository.findBy({
      userId: myId,
      resolvedAt: IsNull(),
    });
    const ids = applications.map((application) => application.townId);
    return this.townsService.getTownsByIds(ids, req);
  }

  async getReceivedApplications(
    myId: number,
    req: Request,
  ): Promise<Response<User>> {
    const applications = await this.applicationsRepository.findBy({
      town: { userId: myId },
      resolvedAt: IsNull(),
    });
    const ids = applications.map((application) => application.userId);
    return this.usersService.getUsersByIds(ids, req);
  }

  async createApplication(
    myId: number,
    dto: CreateApplicationDto,
  ): Promise<void> {
    const town = await this.townsService.throwIfTownNotFound(dto.townId);
    await this.residentsService.throwIfResidentAlreadyIn(myId);
    const application = await this.findApplicationByTownAndUser(
      dto.townId,
      myId,
    );
    if (application) {
      throw new BadRequestException(ApplicationError.ALREADY_EXISTS);
    }
    await this.create(dto.townId, myId);
    this.mqttService.publishNotification(
      myId,
      town.userId,
      myId,
      Notification.CREATE_APPLICATION,
    );
  }

  async deleteApplication(myId: number, townId: number): Promise<void> {
    await this.townsService.throwIfTownNotFound(townId);
    const application = await this.throwIfApplicationNotFound(townId, myId);
    await this.delete(application.id);
  }

  async throwIfApplicationNotFound(
    townId: number,
    userId: number,
  ): Promise<Application> {
    const application = await this.findApplicationByTownAndUser(townId, userId);
    if (!application) {
      throw new NotFoundException(ApplicationError.NOT_FOUND);
    }
    return application;
  }

  private findApplicationByTownAndUser(
    townId: number,
    userId: number,
  ): Promise<Application | null> {
    return this.applicationsRepository.findOneBy({
      townId,
      userId,
      resolvedAt: IsNull(),
    });
  }

  private async create(townId: number, userId: number): Promise<Application> {
    try {
      const application = this.applicationsRepository.create({
        townId,
        userId,
      });
      await this.applicationsRepository.save(application);
      return application;
    } catch (error) {
      throw new InternalServerErrorException(ApplicationError.CREATE_FAILED);
    }
  }

  private async delete(id: number): Promise<void> {
    try {
      await this.applicationsRepository.update(
        { id },
        { resolvedAt: new Date() },
      );
    } catch (error) {
      throw new InternalServerErrorException(ApplicationError.DELETE_FAILED);
    }
  }
}
