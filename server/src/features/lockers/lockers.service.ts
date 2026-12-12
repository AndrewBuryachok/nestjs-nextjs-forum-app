import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Not, Repository, SelectQueryBuilder } from 'typeorm';
import { Locker } from './locker.entity';
import { MqttService } from '../mqtt/mqtt.service';
import { UsersService } from '../users/users.service';
import { Order } from '../orders/order.entity';
import { CreateLockerWithUserDto, EditLockerDto } from './locker.dto';
import { LockerError } from './locker-errors.enum';
import { Request, Response } from '../../common/interfaces';
import { Notification, Status } from '../../common/enums';

@Injectable()
export class LockersService {
  constructor(
    @InjectRepository(Locker)
    private lockersRepository: Repository<Locker>,
    private mqttService: MqttService,
    private usersService: UsersService,
  ) {}

  async getMainLockers(req: Request): Promise<Response<Locker>> {
    const [data, total] =
      await this.getLockersQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  async getMyLockers(myId: number, req: Request): Promise<Response<Locker>> {
    const [data, total] = await this.getLockersQueryBuilder(req)
      .andWhere('ownerUser.id = :myId', { myId })
      .getManyAndCount();
    return { data, total };
  }

  async getAllLockers(req: Request): Promise<Response<Locker>> {
    const [data, total] =
      await this.getLockersQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  selectAllLockers(): Promise<Locker[]> {
    return this.selectLockersQueryBuilder().getMany();
  }

  async createLocker(dto: CreateLockerWithUserDto): Promise<void> {
    await this.usersService.throwIfUserNotFound(dto.userId);
    const locker = await this.create(dto);
    this.mqttService.publishNotification(
      dto.userId,
      0,
      locker.id,
      Notification.CREATE_LOCKER,
    );
  }

  async editMyLocker(
    myId: number,
    lockerId: number,
    dto: EditLockerDto,
  ): Promise<void> {
    const locker = await this.throwIfNotLockerOwner(lockerId, myId);
    await this.editLocker(locker, dto);
  }

  async editUserLocker(lockerId: number, dto: EditLockerDto): Promise<void> {
    const locker = await this.throwIfLockerNotFound(lockerId);
    await this.editLocker(locker, dto);
  }

  private async editLocker(locker: Locker, dto: EditLockerDto): Promise<void> {
    await this.edit(locker.id, dto);
  }

  async deleteMyLocker(myId: number, lockerId: number): Promise<void> {
    const locker = await this.throwIfNotLockerOwner(lockerId, myId);
    await this.deleteLocker(locker);
  }

  async deleteUserLocker(lockerId: number): Promise<void> {
    const locker = await this.throwIfLockerNotFound(lockerId);
    await this.deleteLocker(locker);
  }

  private async deleteLocker(locker: Locker): Promise<void> {
    await this.throwIfLockerHasOrder(locker.id);
    await this.delete(locker.id);
    this.mqttService.unpublishNotification(
      locker.userId,
      0,
      locker.id,
      Notification.CREATE_LOCKER,
    );
  }

  async throwIfLockerNotFound(lockerId: number): Promise<Locker> {
    const locker = await this.findLockerById(lockerId);
    if (!locker) {
      throw new NotFoundException(LockerError.NOT_FOUND);
    }
    return locker;
  }

  async throwIfNotLockerOwner(
    lockerId: number,
    userId: number,
  ): Promise<Locker> {
    const locker = await this.throwIfLockerNotFound(lockerId);
    if (locker.userId !== userId) {
      throw new ForbiddenException(LockerError.NOT_OWNER);
    }
    return locker;
  }

  async throwIfLockerHasOrder(lockerId: number): Promise<void> {
    const order = await this.lockersRepository.manager.existsBy(Order, {
      lockerId,
      status: Not(Status.COMPLETED),
    });
    if (order) {
      throw new BadRequestException(LockerError.HAS_ORDER);
    }
  }

  private findLockerById(id: number): Promise<Locker | null> {
    return this.lockersRepository.findOneBy({ id });
  }

  private async create(dto: CreateLockerWithUserDto): Promise<Locker> {
    try {
      const locker = this.lockersRepository.create({
        userId: dto.userId,
        name: dto.name,
        x: dto.x,
        y: dto.y,
      });
      await this.lockersRepository.save(locker);
      return locker;
    } catch (error) {
      throw new InternalServerErrorException(LockerError.CREATE_FAILED);
    }
  }

  private async edit(id: number, dto: EditLockerDto): Promise<void> {
    try {
      await this.lockersRepository.update(
        { id },
        { name: dto.name, x: dto.x, y: dto.y },
      );
    } catch (error) {
      throw new InternalServerErrorException(LockerError.EDIT_FAILED);
    }
  }

  private async delete(id: number): Promise<void> {
    try {
      await this.lockersRepository.softDelete({ id });
    } catch (error) {
      throw new InternalServerErrorException(LockerError.DELETE_FAILED);
    }
  }

  private selectLockersQueryBuilder(): SelectQueryBuilder<Locker> {
    return this.lockersRepository
      .createQueryBuilder('locker')
      .select(['locker.id', 'locker.name', 'locker.x', 'locker.y'])
      .orderBy('locker.name', 'ASC');
  }

  private getLockersQueryBuilder(req: Request): SelectQueryBuilder<Locker> {
    return this.lockersRepository
      .createQueryBuilder('locker')
      .select([
        'locker.id',
        'locker.name',
        'locker.x',
        'locker.y',
        'locker.createdAt',
      ])
      .innerJoin('locker.user', 'ownerUser')
      .addSelect(['ownerUser.id', 'ownerUser.nick', 'ownerUser.avatar'])
      .where(
        new Brackets(
          (qb) => req.id && qb.where('locker.id = :id', { id: req.id }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.user &&
            qb.where('locker.userId = :userId', { userId: req.user }),
        ),
      )
      .orderBy('locker.id', 'DESC')
      .skip(req.skip)
      .take(req.take);
  }
}
