import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Application } from './application.entity';
import { UsersService } from '../users/users.service';
import { TownsService } from '../towns/towns.service';
import { User } from '../users/user.entity';
import { Town } from '../towns/town.entity';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
    private usersService: UsersService,
    private townsService: TownsService,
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
}
