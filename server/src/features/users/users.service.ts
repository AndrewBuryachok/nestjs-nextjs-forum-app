import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository, SelectQueryBuilder } from 'typeorm';
import { User } from './user.entity';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getMainUsers(req: Request): Promise<Response<User>> {
    const [data, total] =
      await this.getUsersQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  async getAllUsers(req: Request): Promise<Response<User>> {
    const [data, total] =
      await this.getUsersQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  selectAllUsers(): Promise<User[]> {
    return this.selectUsersQueryBuilder().getMany();
  }

  private selectUsersQueryBuilder(): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .select(['user.id', 'user.nick', 'user.avatar'])
      .orderBy('user.nick', 'ASC');
  }

  private getUsersQueryBuilder(req: Request): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .select([
        'user.id',
        'user.nick',
        'user.avatar',
        'user.roles',
        'user.createdAt',
      ])
      .where(
        new Brackets(
          (qb) => req.id && qb.where('user.id = :id', { id: req.id }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.user && qb.where('user.id = :userId', { userId: req.user }),
        ),
      )
      .orderBy('user.id', 'DESC')
      .skip(req.skip)
      .take(req.take);
  }
}
