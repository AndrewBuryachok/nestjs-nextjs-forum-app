import { setSeederFactory } from 'typeorm-extension';
import { Invitation } from '../../features/invitations/invitation.entity';

export default setSeederFactory(Invitation, (faker) => {
  const invitation = new Invitation();
  return invitation;
});
