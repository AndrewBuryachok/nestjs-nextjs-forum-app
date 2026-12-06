import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository, SelectQueryBuilder } from 'typeorm';
import { Transactional } from 'typeorm-transactional';
import { Card } from './card.entity';
import { CardUser } from './card-user.entity';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { CreateCardWithUserDto, EditCardDto } from './card.dto';
import { CardError } from './card-errors.enum';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private cardsRepository: Repository<Card>,
    @InjectRepository(CardUser)
    private cardsUsersRepository: Repository<CardUser>,
    private usersService: UsersService,
  ) {}

  async getMyCards(myId: number, req: Request): Promise<Response<Card>> {
    const [data, total] = await this.getCardsQueryBuilder(req)
      .innerJoin('card.cardUsers', 'cardUsers')
      .andWhere('cardUsers.userId = :myId', { myId })
      .getManyAndCount();
    return { data, total };
  }

  async getAllCards(req: Request): Promise<Response<Card>> {
    const [data, total] =
      await this.getCardsQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  async selectCardUsers(cardId: number): Promise<User[]> {
    const cardUsers = await this.findUsersByCard(cardId);
    const ids = cardUsers.map((cardUser) => cardUser.userId);
    return this.usersService.selectUsersByIds(ids);
  }

  async createCard(dto: CreateCardWithUserDto): Promise<void> {
    await this.usersService.throwIfUserNotFound(dto.userId);
    await this.create(dto);
  }

  async editMyCard(
    myId: number,
    cardId: number,
    dto: EditCardDto,
  ): Promise<void> {
    const card = await this.throwIfNotCardOwner(cardId, myId);
    await this.editCard(card, dto);
  }

  async editUserCard(cardId: number, dto: EditCardDto): Promise<void> {
    const card = await this.throwIfCardNotFound(cardId);
    await this.editCard(card, dto);
  }

  private async editCard(card: Card, dto: EditCardDto): Promise<void> {
    await this.edit(card.id, dto);
  }

  async throwIfCardNotFound(cardId: number): Promise<Card> {
    const card = await this.findCardById(cardId);
    if (!card) {
      throw new NotFoundException(CardError.NOT_FOUND);
    }
    return card;
  }

  async throwIfNotCardOwner(cardId: number, userId: number): Promise<Card> {
    const card = await this.throwIfCardNotFound(cardId);
    if (card.userId !== userId) {
      throw new ForbiddenException(CardError.NOT_OWNER);
    }
    return card;
  }

  private findCardById(id: number): Promise<Card | null> {
    return this.cardsRepository.findOneBy({ id });
  }

  private findUsersByCard(cardId: number): Promise<CardUser[]> {
    return this.cardsUsersRepository.findBy({ cardId });
  }

  @Transactional()
  private async create(dto: CreateCardWithUserDto): Promise<Card> {
    try {
      const card = this.cardsRepository.create({
        userId: dto.userId,
        name: dto.name,
      });
      await this.cardsRepository.save(card);
      const cardUser = this.cardsUsersRepository.create({
        cardId: card.id,
        userId: dto.userId,
      });
      await this.cardsUsersRepository.save(cardUser);
      return card;
    } catch (error) {
      throw new InternalServerErrorException(CardError.CREATE_FAILED);
    }
  }

  private async edit(id: number, dto: EditCardDto): Promise<void> {
    try {
      await this.cardsRepository.update({ id }, { name: dto.name });
    } catch (error) {
      throw new InternalServerErrorException(CardError.EDIT_FAILED);
    }
  }

  private getCardsQueryBuilder(req: Request): SelectQueryBuilder<Card> {
    return this.cardsRepository
      .createQueryBuilder('card')
      .select(['card.id', 'card.name', 'card.balance', 'card.createdAt'])
      .innerJoin('card.user', 'ownerUser')
      .addSelect(['ownerUser.id', 'ownerUser.nick', 'ownerUser.avatar'])
      .loadRelationCountAndMap('card.users', 'card.cardUsers')
      .where(
        new Brackets(
          (qb) => req.id && qb.where('card.id = :id', { id: req.id }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.user && qb.where('card.userId = :userId', { userId: req.user }),
        ),
      )
      .orderBy('card.id', 'DESC')
      .skip(req.skip)
      .take(req.take);
  }
}
