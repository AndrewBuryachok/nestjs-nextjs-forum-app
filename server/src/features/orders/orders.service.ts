import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository, SelectQueryBuilder } from 'typeorm';
import { Transactional } from 'typeorm-transactional';
import { Order } from './order.entity';
import { MqttService } from '../mqtt/mqtt.service';
import { CardsService } from '../cards/cards.service';
import { TransactionsService } from '../transactions/transactions.service';
import { LockersService } from '../lockers/lockers.service';
import { CreateOrderWithUserDto } from './order.dto';
import { OrderError } from './order-errors.enum';
import { Request, Response } from '../../common/interfaces';
import { Notification, Status, TransactionType } from '../../common/enums';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private mqttService: MqttService,
    private cardsService: CardsService,
    private transactionsService: TransactionsService,
    private lockersService: LockersService,
  ) {}

  async getMainOrders(req: Request): Promise<Response<Order>> {
    const [data, total] = await this.getOrdersQueryBuilder(req)
      .andWhere('order.status = :status', { status: Status.CREATED })
      .getManyAndCount();
    return { data, total };
  }

  async getMyOrders(myId: number, req: Request): Promise<Response<Order>> {
    const [data, total] = await this.getOrdersQueryBuilder(req)
      .leftJoin('customerCard.cardUsers', 'customerCardUsers')
      .leftJoin('courierCard.cardUsers', 'courierCardUsers')
      .andWhere(
        new Brackets((qb) =>
          qb
            .where('customerCardUsers.userId = :myId')
            .orWhere('courierCardUsers.userId = :myId'),
        ),
        { myId },
      )
      .getManyAndCount();
    return { data: await this.withIsFromAndIsTo(data, myId), total };
  }

  async getAllOrders(req: Request): Promise<Response<Order>> {
    const [data, total] =
      await this.getOrdersQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  @Transactional()
  async createOrder(dto: CreateOrderWithUserDto): Promise<void> {
    await this.lockersService.throwIfLockerNotFound(dto.lockerId);
    await this.transactionsService.createDecreaseTransaction({
      userId: dto.userId,
      cardId: dto.cardId,
      type: TransactionType.CREATE_ORDER,
      sum: dto.sum,
      description: dto.description,
      item: dto.item,
    });
    const order = await this.create(dto);
    this.mqttService.publishNotification(
      dto.userId,
      0,
      order.id,
      Notification.CREATE_ORDER,
    );
  }

  private async create(dto: CreateOrderWithUserDto): Promise<Order> {
    try {
      const order = this.ordersRepository.create({
        lockerId: dto.lockerId,
        customerUserId: dto.userId,
        customerCardId: dto.cardId,
        item: dto.item,
        description: dto.description,
        amount: dto.amount,
        unit: dto.unit,
        sum: dto.sum,
        status: Status.CREATED,
      });
      await this.ordersRepository.save(order);
      return order;
    } catch (error) {
      throw new InternalServerErrorException(OrderError.CREATE_FAILED);
    }
  }

  private async withIsFromAndIsTo(
    orders: Order[],
    userId: number,
  ): Promise<Order[]> {
    const cards = await this.cardsService.findIdsByUser(userId);
    for (const order of orders) {
      order.isFrom = cards.has(order.customerCard.id);
      order.isTo = !!order.courierCard && cards.has(order.courierCard.id);
    }
    return orders;
  }

  private getOrdersQueryBuilder(req: Request): SelectQueryBuilder<Order> {
    return this.ordersRepository
      .createQueryBuilder('order')
      .select([
        'order.id',
        'order.item',
        'order.description',
        'order.amount',
        'order.unit',
        'order.sum',
        'order.status',
        'order.createdAt',
      ])
      .innerJoin('order.locker', 'locker')
      .addSelect(['locker.id', 'locker.name', 'locker.x', 'locker.y'])
      .innerJoin('order.customerUser', 'customerUser')
      .addSelect([
        'customerUser.id',
        'customerUser.nick',
        'customerUser.avatar',
      ])
      .innerJoin('order.customerCard', 'customerCard')
      .addSelect(['customerCard.id', 'customerCard.name'])
      .leftJoin('order.courierUser', 'courierUser')
      .addSelect(['courierUser.id', 'courierUser.nick', 'courierUser.avatar'])
      .leftJoin('order.courierCard', 'courierCard')
      .addSelect(['courierCard.id', 'courierCard.name'])
      .where(
        new Brackets(
          (qb) => req.id && qb.where('order.id = :id', { id: req.id }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.user &&
            qb
              .where('order.customerUserId = :userId')
              .orWhere('order.courierUserId = :userId'),
        ),
        { userId: req.user },
      )
      .orderBy('order.id', 'DESC')
      .skip(req.skip)
      .take(req.take);
  }
}
