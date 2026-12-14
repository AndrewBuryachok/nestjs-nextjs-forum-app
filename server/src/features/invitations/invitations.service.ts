import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Invitation } from './invitation.entity';
import { UsersService } from '../users/users.service';
import { TownsService } from '../towns/towns.service';
import { User } from '../users/user.entity';
import { Town } from '../towns/town.entity';
import { Request, Response } from '../../common/interfaces';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectRepository(Invitation)
    private invitationsRepository: Repository<Invitation>,
    private usersService: UsersService,
    private townsService: TownsService,
  ) {}

  async getSentInvitations(
    myId: number,
    req: Request,
  ): Promise<Response<User>> {
    const invitations = await this.invitationsRepository.findBy({
      town: { userId: myId },
      resolvedAt: IsNull(),
    });
    const ids = invitations.map((invitation) => invitation.userId);
    return this.usersService.getUsersByIds(ids, req);
  }

  async getReceivedInvitations(
    myId: number,
    req: Request,
  ): Promise<Response<Town>> {
    const invitations = await this.invitationsRepository.findBy({
      userId: myId,
      resolvedAt: IsNull(),
    });
    const ids = invitations.map((invitation) => invitation.townId);
    return this.townsService.getTownsByIds(ids, req);
  }
}
