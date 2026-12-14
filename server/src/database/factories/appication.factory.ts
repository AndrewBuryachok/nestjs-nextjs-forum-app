import { setSeederFactory } from 'typeorm-extension';
import { Application } from '../../features/applications/application.entity';

export default setSeederFactory(Application, (faker) => {
  const application = new Application();
  return application;
});
