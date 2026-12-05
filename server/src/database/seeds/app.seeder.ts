import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { faker } from '@faker-js/faker';
import { User } from '../../features/users/user.entity';
import { Town } from '../../features/towns/town.entity';
import { Card } from '../../features/cards/card.entity';

export default class AppSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ) {
    const userFactory = factoryManager.get(User);
    const users: User[] = [];
    for (let i = 0; i < 20; i++) {
      const id = i + 1;
      const user = await userFactory.make({ id });
      users.push(user);
    }
    const townFactory = factoryManager.get(Town);
    const towns: Town[] = [];
    for (let i = 0; i < 10; i++) {
      const id = i + 1;
      const user = faker.helpers.arrayElement(
        users.filter((user) => !towns.find((town) => town.user.id === user.id)),
      );
      const town = await townFactory.make({ id, user });
      towns.push(town);
    }
    const cardFactory = factoryManager.get(Card);
    const cards: Card[] = [];
    for (let i = 0; i < 40; i++) {
      const id = i + 1;
      const user = faker.helpers.arrayElement(users);
      const card = await cardFactory.make({ id, user });
      cards.push(card);
    }
    await dataSource.getRepository(User).save(users);
    await dataSource.getRepository(Town).save(towns);
    await dataSource.getRepository(Card).save(cards);
  }
}
