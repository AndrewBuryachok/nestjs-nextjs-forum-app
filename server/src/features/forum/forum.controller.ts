import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ForumService } from './forum.service';
import { User } from '../users/user.entity';
import { Card } from '../cards/card.entity';
import { UserIdDto, UserNickDto } from '../users/user.dto';
import { CreateTransactionDto } from '../transactions/transaction.dto';
import { Public } from '../../common/decorators';
import { ForumApiKeyGuard } from '../../common/guards';

@Public()
@UseGuards(ForumApiKeyGuard)
@Controller('forum')
export class ForumController {
  constructor(private forumService: ForumService) {}

  @Get(':nick/santa')
  getMySanta(@Param() { nick }: UserNickDto): Promise<{ nick: string }> {
    return this.forumService.getMySanta(nick);
  }

  @Post(':nick/santa')
  createSanta(@Param() { nick }: UserNickDto): Promise<void> {
    return this.forumService.createSanta(nick);
  }

  @Get(':nick/auth')
  selectOneUser(@Param() { nick }: UserNickDto): Promise<User> {
    return this.forumService.selectOneUser(nick);
  }

  @Get(':userId/cards/my/select')
  selectMyCards(@Param() { userId }: UserIdDto): Promise<Card[]> {
    return this.forumService.selectMyCards(userId);
  }

  @Get(':myId/cards/:userId/select')
  selectUserCards(@Param() { userId }: UserIdDto): Promise<Card[]> {
    return this.forumService.selectUserCards(userId);
  }

  @Post(':userId/transactions/deposit')
  createDepositTransaction(
    @Param() { userId }: UserIdDto,
    @Body() dto: CreateTransactionDto,
  ): Promise<void> {
    return this.forumService.createDepositTransaction(userId, dto);
  }

  @Post(':userId/transactions/withdraw')
  createWithdrawTransaction(
    @Param() { userId }: UserIdDto,
    @Body() dto: CreateTransactionDto,
  ): Promise<void> {
    return this.forumService.createWithdrawTransaction(userId, dto);
  }
}
