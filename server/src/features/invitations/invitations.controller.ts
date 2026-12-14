import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { InvitationsService } from './invitations.service';
import { User } from '../users/user.entity';
import { Town } from '../towns/town.entity';
import { CreateInvitationDto } from './invitation.dto';
import { UserIdDto } from '../users/user.dto';
import { MyId } from '../../common/decorators';
import { Request, Response } from '../../common/interfaces';

@Controller('invitations')
export class InvitationsController {
  constructor(private invitationsService: InvitationsService) {}

  @Get('sent')
  getSentInvitations(
    @MyId() myId: number,
    @Query() req: Request,
  ): Promise<Response<User>> {
    return this.invitationsService.getSentInvitations(myId, req);
  }

  @Get('received')
  getReceivedInvitations(
    @MyId() myId: number,
    @Query() req: Request,
  ): Promise<Response<Town>> {
    return this.invitationsService.getReceivedInvitations(myId, req);
  }

  @Post()
  createInvitation(
    @MyId() myId: number,
    @Body() dto: CreateInvitationDto,
  ): Promise<void> {
    return this.invitationsService.createInvitation(myId, dto);
  }

  @Delete(':userId')
  deleteInvitation(
    @MyId() myId: number,
    @Param() { userId }: UserIdDto,
  ): Promise<void> {
    return this.invitationsService.deleteInvitation(myId, userId);
  }
}
