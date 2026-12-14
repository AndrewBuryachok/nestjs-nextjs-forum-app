import { Entity } from 'typeorm';
import { InvitationOrApplication } from '../towns/invitation-or-application.entity';

@Entity('invitations')
export class Invitation extends InvitationOrApplication {}
