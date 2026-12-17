import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class ForumService {
  constructor(private usersService: UsersService) {}

  selectOneUser(nick: string): Promise<User> {
    return this.usersService.selectOneUserByNick(nick);
  }
}
