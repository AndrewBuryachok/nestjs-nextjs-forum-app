import { Injectable } from '@nestjs/common';
import { SantasService } from '../santas/santas.service';
import { UsersService } from '../users/users.service';
import { CardsService } from '../cards/cards.service';
import { TransactionsService } from '../transactions/transactions.service';
import { User } from '../users/user.entity';
import { Card } from '../cards/card.entity';
import { CreateTransactionDto } from '../transactions/transaction.dto';

@Injectable()
export class ForumService {
  constructor(
    private santasService: SantasService,
    private usersService: UsersService,
    private cardsService: CardsService,
    private transactionsService: TransactionsService,
  ) {}

  getMySanta(nick: string): Promise<{ nick: string }> {
    return this.santasService.getMySanta(nick);
  }

  createSanta(nick: string): Promise<void> {
    return this.santasService.createSanta(nick);
  }

  selectOneUser(nick: string): Promise<User> {
    return this.usersService.selectOneUserByNick(nick);
  }

  selectMyCards(myId: number): Promise<Card[]> {
    return this.cardsService.selectUserCardsWithBalance(myId);
  }

  selectUserCards(userId: number): Promise<Card[]> {
    return this.cardsService.selectUserCards(userId);
  }

  createDepositTransaction(
    myId: number,
    dto: CreateTransactionDto,
  ): Promise<void> {
    return this.transactionsService.createDepositTransaction(myId, dto);
  }

  createWithdrawTransaction(
    myId: number,
    dto: CreateTransactionDto,
  ): Promise<void> {
    return this.transactionsService.createWithdrawTransaction(myId, dto);
  }
}
