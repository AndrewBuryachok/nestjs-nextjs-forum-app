import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resident } from './resident.entity';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { ResidentError } from './resident-errors.enum';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class ResidentsService {
  constructor(
    @InjectRepository(Resident)
    private residentsRepository: Repository<Resident>,
    private usersService: UsersService,
  ) {}

  async getMyResidents(myId: number, req: Request): Promise<Response<User>> {
    const residents = await this.residentsRepository.findBy({
      town: { residents: { userId: myId } },
    });
    const ids = residents.map((resident) => resident.userId);
    return this.usersService.getUsersByIds(ids, req);
  }

  async selectTownResidents(townId: number): Promise<User[]> {
    const residents = await this.residentsRepository.findBy({ townId });
    const ids = residents.map((resident) => resident.userId);
    return this.usersService.selectUsersByIds(ids);
  }

  async selectNotResidents(): Promise<User[]> {
    const residents = await this.residentsRepository.find();
    const ids = residents.map((resident) => resident.userId);
    return this.usersService.selectUsersByNotIds(ids);
  }

  async createResident(townId: number, userId: number): Promise<void> {
    await this.create(townId, userId);
  }

  async throwIfResidentAlreadyIn(userId: number): Promise<void> {
    const resident = await this.residentsRepository.findOneBy({ userId });
    if (resident) {
      throw new BadRequestException(ResidentError.ALREADY_IN);
    }
  }

  private async create(townId: number, userId: number): Promise<Resident> {
    try {
      const resident = this.residentsRepository.create({ townId, userId });
      await this.residentsRepository.save(resident);
      return resident;
    } catch (error) {
      throw new InternalServerErrorException(ResidentError.CREATE_FAILED);
    }
  }
}
