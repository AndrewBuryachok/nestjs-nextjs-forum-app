import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  getMainUsers(): Promise<User[]> {
    return this.getUsersQueryBuilder().getMany();
  }

  getAllUsers(): Promise<User[]> {
    return this.getUsersQueryBuilder().getMany();
  }

  private getUsersQueryBuilder(): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .select([
        'user.id',
        'user.nick',
        'user.avatar',
        'user.roles',
        'user.createdAt',
      ])
      .orderBy('user.id', 'DESC');
  }
}
