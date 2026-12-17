import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository, SelectQueryBuilder } from 'typeorm';
import { User } from './user.entity';
import { RedisService } from '../redis/redis.service';
import {
  ChangeMyPasswordDto,
  ChangeUserPasswordDto,
  CreateUserDto,
  EditUserProfileDto,
  UpdateUserRoleDto,
} from './user.dto';
import { UserError } from './user-errors.enum';
import { Request, Response } from '../../common/interfaces';
import { compareData, hashData } from '../../common/utils';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private redisService: RedisService,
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

  async getUsersByIds(ids: number[], req: Request): Promise<Response<User>> {
    const [data, total] = await this.getUsersQueryBuilder(req)
      .andWhere('user.id = ANY (:ids)', { ids })
      .getManyAndCount();
    return { data, total };
  }

  selectAllUsers(): Promise<User[]> {
    return this.selectUsersQueryBuilder().getMany();
  }

  selectOneUser(userId: number): Promise<User> {
    return this.selectUsersQueryBuilder()
      .where('user.id = :userId', { userId })
      .getOneOrFail();
  }

  selectOneUserByNick(nick: string): Promise<User> {
    return this.selectUsersQueryBuilder()
      .where('user.nick = :nick', { nick })
      .getOneOrFail();
  }

  selectUsersByIds(ids: number[]): Promise<User[]> {
    return this.selectUsersQueryBuilder()
      .where('user.id = ANY (:ids)', { ids })
      .getMany();
  }

  selectUsersByNotIds(ids: number[]): Promise<User[]> {
    return this.selectUsersQueryBuilder()
      .where('user.id != ALL (:ids)', { ids })
      .getMany();
  }

  async createUser(dto: CreateUserDto): Promise<User> {
    await this.throwIfNickAlreadyUsed(dto.nick);
    const user = await this.create(dto);
    await this.redisService.set(`users:${dto.nick}:id`, String(user.id));
    return user;
  }

  async setUserToken(userId: number, token: string): Promise<void> {
    await this.setToken(userId, token);
  }

  async resetUserToken(userId: number): Promise<void> {
    await this.resetToken(userId);
  }

  async editUserProfile(
    userId: number,
    dto: EditUserProfileDto,
  ): Promise<void> {
    const user = await this.throwIfUserNotFound(userId);
    await this.throwIfNickAlreadyUsed(dto.nick, userId);
    await this.editProfile(userId, dto);
    if (dto.nick !== user.nick) {
      await this.redisService.del(`users:${user.nick}:id`);
      await this.redisService.set(`users:${dto.nick}:id`, String(userId));
    }
  }

  async changeMyPassword(
    myId: number,
    dto: ChangeMyPasswordDto,
  ): Promise<void> {
    const user = await this.throwIfUserNotFound(myId);
    if (!(await compareData(dto.oldPassword, user.password))) {
      throw new BadRequestException(UserError.INVALID_PASSWORD);
    }
    const password = await hashData(dto.newPassword);
    await this.changePassword(myId, { password });
  }

  async changeUserPassword(
    userId: number,
    dto: ChangeUserPasswordDto,
  ): Promise<void> {
    await this.throwIfUserNotFound(userId);
    const password = await hashData(dto.password);
    await this.changePassword(userId, { password });
  }

  async addUserRole(userId: number, dto: UpdateUserRoleDto): Promise<void> {
    const user = await this.throwIfUserNotFound(userId);
    if (user.roles.includes(dto.role)) {
      throw new BadRequestException(UserError.ALREADY_HAVE_ROLE);
    }
    await this.addRole(user, dto);
  }

  async removeUserRole(userId: number, dto: UpdateUserRoleDto): Promise<void> {
    const user = await this.throwIfUserNotFound(userId);
    if (!user.roles.includes(dto.role)) {
      throw new BadRequestException(UserError.NOT_HAVE_ROLE);
    }
    await this.removeRole(user, dto);
  }

  async setUserOnline(userId: number, isOnline: boolean): Promise<void> {
    await this.setOnline(userId, isOnline);
  }

  async resetUsersOnline(): Promise<void> {
    await this.resetOnline();
  }

  async throwIfNickAlreadyUsed(nick: string, id?: number): Promise<void> {
    const user = await this.findUserByNick(nick);
    if (user && user.id !== id) {
      throw new BadRequestException(UserError.NICK_ALREADY_USED);
    }
  }

  async throwIfUserNotFound(userId: number): Promise<User> {
    const user = await this.findUserById(userId);
    if (!user) {
      throw new NotFoundException(UserError.NOT_FOUND);
    }
    return user;
  }

  findUserById(id: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ id });
  }

  findUserByNick(nick: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ nick });
  }

  async findIdByNick(nick: string): Promise<number | null> {
    const id = await this.redisService.get(`users:${nick}:id`);
    return id ? Number(id) : null;
  }

  private async create(dto: CreateUserDto): Promise<User> {
    try {
      const user = this.usersRepository.create({
        nick: dto.nick,
        password: dto.password,
      });
      await this.usersRepository.save(user);
      return user;
    } catch (error) {
      throw new InternalServerErrorException(UserError.CREATE_FAILED);
    }
  }

  private async setToken(id: number, token: string): Promise<void> {
    try {
      await this.usersRepository.update({ id }, { token });
    } catch (error) {
      throw new InternalServerErrorException(UserError.SET_TOKEN_FAILED);
    }
  }

  private async resetToken(id: number): Promise<void> {
    try {
      await this.usersRepository.update({ id }, { token: '' });
    } catch (error) {
      throw new InternalServerErrorException(UserError.RESET_TOKEN_FAILED);
    }
  }

  private async editProfile(
    id: number,
    dto: EditUserProfileDto,
  ): Promise<void> {
    try {
      await this.usersRepository.update(
        { id },
        { nick: dto.nick, avatar: dto.avatar },
      );
    } catch (error) {
      throw new InternalServerErrorException(UserError.EDIT_PROFILE_FAILED);
    }
  }

  private async changePassword(
    id: number,
    dto: ChangeUserPasswordDto,
  ): Promise<void> {
    try {
      await this.usersRepository.update({ id }, { password: dto.password });
    } catch (error) {
      throw new InternalServerErrorException(UserError.CHANGE_PASSWORD_FAILED);
    }
  }

  private async addRole(user: User, dto: UpdateUserRoleDto): Promise<void> {
    try {
      await this.usersRepository.update(
        { id: user.id },
        { roles: [...user.roles, dto.role] },
      );
    } catch (error) {
      throw new InternalServerErrorException(UserError.ADD_ROLE_FAILED);
    }
  }

  private async removeRole(user: User, dto: UpdateUserRoleDto): Promise<void> {
    try {
      await this.usersRepository.update(
        { id: user.id },
        { roles: user.roles.filter((role) => role !== dto.role) },
      );
    } catch (error) {
      throw new InternalServerErrorException(UserError.REMOVE_ROLE_FAILED);
    }
  }

  private async setOnline(id: number, isOnline: boolean): Promise<void> {
    try {
      await this.usersRepository.update(
        { id },
        { isOnline, onlineAt: new Date() },
      );
    } catch (error) {
      throw new InternalServerErrorException(UserError.SET_ONLINE_FAILED);
    }
  }

  private async resetOnline(): Promise<void> {
    try {
      await this.usersRepository.update(
        { isOnline: true },
        { isOnline: false },
      );
    } catch (error) {
      throw new InternalServerErrorException(UserError.RESET_ONLINE_FAILED);
    }
  }

  private selectUsersQueryBuilder(): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .select(['user.id', 'user.nick', 'user.avatar'])
      .orderBy('user.isOnline', 'DESC')
      .addOrderBy('user.onlineAt', 'DESC');
  }

  private getUsersQueryBuilder(req: Request): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .leftJoin('user.residents', 'resident')
      .leftJoinAndMapOne(
        'user.town',
        'towns',
        'town',
        'town.id = resident.townId',
      )
      .leftJoin('town.user', 'ownerUser')
      .select([
        'user.id',
        'user.nick',
        'user.avatar',
        'user.roles',
        'user.isOnline',
        'user.createdAt',
        'user.onlineAt',
        'town.id',
        'town.name',
        'town.x',
        'town.y',
        'ownerUser.id',
        'ownerUser.nick',
        'ownerUser.avatar',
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
      .orderBy('user.isOnline', 'DESC')
      .addOrderBy('user.onlineAt', 'DESC')
      .skip(req.skip)
      .take(req.take);
  }
}
