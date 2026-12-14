import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resident } from './resident.entity';
import { UsersService } from '../users/users.service';
import { TownsService } from '../towns/towns.service';
import { User } from '../users/user.entity';
import { ResidentError } from './resident-errors.enum';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class ResidentsService {
  constructor(
    @InjectRepository(Resident)
    private residentsRepository: Repository<Resident>,
    private usersService: UsersService,
    @Inject(forwardRef(() => TownsService))
    private townsService: TownsService,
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

  async kickResident(myId: number, userId: number): Promise<void> {
    const town = await this.townsService.throwIfNotTownMayor(myId);
    const resident = await this.throwIfResidentNotIn(town.id, userId);
    this.throwIfResidentIsOwner(userId, myId);
    await this.delete(resident.id);
  }

  async leaveTown(myId: number): Promise<void> {
    const resident = await this.residentsRepository.findOne({
      relations: { town: true },
      where: { userId: myId },
    });
    if (!resident) {
      throw new BadRequestException(ResidentError.NOT_RESIDENT);
    }
    this.throwIfResidentIsOwner(myId, resident.town.userId);
    await this.delete(resident.id);
  }

  async throwIfResidentAlreadyIn(userId: number): Promise<void> {
    const resident = await this.residentsRepository.findOneBy({ userId });
    if (resident) {
      throw new BadRequestException(ResidentError.ALREADY_IN);
    }
  }

  async throwIfResidentNotIn(
    townId: number,
    userId: number,
  ): Promise<Resident> {
    const resident = await this.residentsRepository.findOneBy({
      townId,
      userId,
    });
    if (!resident) {
      throw new BadRequestException(ResidentError.NOT_IN);
    }
    return resident;
  }

  private throwIfResidentIsOwner(userId: number, ownerUserId: number): void {
    if (userId === ownerUserId) {
      throw new BadRequestException(ResidentError.IS_OWNER);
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

  private async delete(id: number): Promise<void> {
    try {
      await this.residentsRepository.softDelete({ id });
    } catch (error) {
      throw new InternalServerErrorException(ResidentError.DELETE_FAILED);
    }
  }
}
