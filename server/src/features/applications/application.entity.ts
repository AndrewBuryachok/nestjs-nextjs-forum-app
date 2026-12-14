import { Entity } from 'typeorm';
import { InvitationOrApplication } from '../towns/invitation-or-application.entity';

@Entity('applications')
export class Application extends InvitationOrApplication {}
