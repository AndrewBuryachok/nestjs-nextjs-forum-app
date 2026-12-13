import { setSeederFactory } from 'typeorm-extension';
import { Resident } from '../../features/residents/resident.entity';

export default setSeederFactory(Resident, (faker) => {
  const resident = new Resident();
  return resident;
});
