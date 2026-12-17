import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ForumService } from './forum.service';
import { User } from '../users/user.entity';
import { UserNickDto } from '../users/user.dto';
import { Public } from '../../common/decorators';
import { ForumApiKeyGuard } from '../../common/guards';

@Public()
@UseGuards(ForumApiKeyGuard)
@Controller('forum')
export class ForumController {
  constructor(private forumService: ForumService) {}

  @Get(':nick/auth')
  selectOneUser(@Param() { nick }: UserNickDto): Promise<User> {
    return this.forumService.selectOneUser(nick);
  }
}
