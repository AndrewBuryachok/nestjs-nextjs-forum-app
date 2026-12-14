import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { faker } from '@faker-js/faker';
import { User } from '../../features/users/user.entity';
import { Town } from '../../features/towns/town.entity';
import { Resident } from '../../features/residents/resident.entity';
import { Invitation } from '../../features/invitations/invitation.entity';
import { Application } from '../../features/applications/application.entity';
import { TownChunk } from '../../features/towns/town-chunk.entity';
import { Card } from '../../features/cards/card.entity';
import { CardUser } from '../../features/cards/card-user.entity';
import { Transaction } from '../../features/transactions/transaction.entity';
import { Plot } from '../../features/plots/plot.entity';
import { Rent } from '../../features/rents/rent.entity';
import { Shop } from '../../features/shops/shop.entity';
import { Product } from '../../features/products/product.entity';
import { Locker } from '../../features/lockers/locker.entity';
import { Order } from '../../features/orders/order.entity';
import { Status, TransactionType } from '../../common/enums';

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
    const residentFactory = factoryManager.get(Resident);
    const residents: Resident[] = [];
    for (const town of towns) {
      const resident = await residentFactory.make({ town, user: town.user });
      residents.push(resident);
    }
    const invitationFactory = factoryManager.get(Invitation);
    const invitations: Invitation[] = [];
    for (const town of towns) {
      const u = faker.helpers.arrayElements(users, { min: 1, max: 5 });
      for (const user of u) {
        const invitation = await invitationFactory.make({ town, user });
        invitations.push(invitation);
      }
    }
    const applicationFactory = factoryManager.get(Application);
    const applications: Application[] = [];
    for (const town of towns) {
      const u = faker.helpers.arrayElements(users, { min: 1, max: 5 });
      for (const user of u) {
        const application = await applicationFactory.make({ town, user });
        applications.push(application);
      }
    }
    const townChunkFactory = factoryManager.get(TownChunk);
    const townsChunks: TownChunk[] = [];
    for (const town of towns) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (faker.datatype.boolean()) {
            const x = Math.floor(town.x / 16) + i;
            const y = Math.floor(town.y / 16) + j;
            const townChunk = await townChunkFactory.make({ town, x, y });
            townsChunks.push(townChunk);
          }
        }
      }
    }
    for (let i = 0; i < 5; i++) {
      const town = faker.helpers.arrayElement(towns);
      const user = faker.helpers.arrayElement(
        users.filter(
          (user) => !residents.find((resident) => resident.user.id === user.id),
        ),
      );
      const resident = await residentFactory.make({ town, user });
      residents.push(resident);
    }
    const cardFactory = factoryManager.get(Card);
    const cards: Card[] = [];
    for (let i = 0; i < 40; i++) {
      const id = i + 1;
      const user = faker.helpers.arrayElement(users);
      const card = await cardFactory.make({ id, user });
      cards.push(card);
    }
    const cardUserFactory = factoryManager.get(CardUser);
    const cardsUsers: CardUser[] = [];
    for (const card of cards) {
      const cardUsers = faker.helpers.arrayElements(
        users.filter((user) => user.id !== card.user.id),
        { min: 0, max: 4 },
      );
      for (const user of [card.user, ...cardUsers]) {
        const cardUser = await cardUserFactory.make({ card, user });
        cardsUsers.push(cardUser);
      }
    }
    const randomUserOf = (card: Card) =>
      faker.helpers.arrayElement(
        cardsUsers.filter((cardUser) => cardUser.card.id === card.id),
      ).user;
    const transactionFactory = factoryManager.get(Transaction);
    const transactions: Transaction[] = [];
    for (let i = 0; i < 70; i++) {
      const bankerUser = faker.helpers.arrayElement(users);
      const sum = faker.number.int({ min: 1, max: 100 });
      const receiverCard = faker.helpers.arrayElement(cards);
      receiverCard.balance += sum;
      const receiverUser = randomUserOf(receiverCard);
      const transaction = await transactionFactory.make({
        bankerUser,
        receiverUser,
        receiverCard,
        type: TransactionType.DEPOSIT,
        sum,
        description: '',
      });
      transactions.push(transaction);
    }
    for (let i = 0; i < 10; i++) {
      const bankerUser = faker.helpers.arrayElement(users);
      const sum = faker.number.int({ min: 1, max: 100 });
      const senderCard = faker.helpers.arrayElement(
        cards.filter((card) => card.balance >= sum),
      );
      senderCard.balance -= sum;
      const senderUser = randomUserOf(senderCard);
      const transaction = await transactionFactory.make({
        bankerUser,
        senderUser,
        senderCard,
        type: TransactionType.WITHDRAW,
        sum,
        description: '',
      });
      transactions.push(transaction);
    }
    for (let i = 0; i < 40; i++) {
      const sum = faker.number.int({ min: 1, max: 100 });
      const senderCard = faker.helpers.arrayElement(
        cards.filter((card) => card.balance >= sum),
      );
      const receiverCard = faker.helpers.arrayElement(cards);
      senderCard.balance -= sum;
      receiverCard.balance += sum;
      const senderUser = randomUserOf(senderCard);
      const receiverUser = randomUserOf(receiverCard);
      const transfer = await transactionFactory.make({
        senderUser,
        senderCard,
        receiverUser,
        receiverCard,
        type: TransactionType.TRANSFER,
        sum,
        description: faker.lorem.words(2),
      });
      transactions.push(transfer);
    }
    const plotFactory = factoryManager.get(Plot);
    const plots: Plot[] = [];
    for (let i = 0; i < 40; i++) {
      const id = i + 1;
      const card = faker.helpers.arrayElement(cards);
      const user = randomUserOf(card);
      const plot = await plotFactory.make({ id, user, card });
      plots.push(plot);
    }
    const rentFactory = factoryManager.get(Rent);
    const rents: Rent[] = [];
    for (let i = 0; i < 20; i++) {
      const id = i + 1;
      const plot = faker.helpers.arrayElement(
        plots.filter((plot) => !rents.find((rent) => rent.plot.id === plot.id)),
      );
      const card = faker.helpers.arrayElement(
        cards.filter((card) => card.balance >= plot.price),
      );
      card.balance -= plot.price;
      plot.card.balance += plot.price;
      const user = randomUserOf(card);
      const transfer = await transactionFactory.make({
        senderUser: user,
        senderCard: card,
        receiverUser: plot.user,
        receiverCard: plot.card,
        type: TransactionType.RESERVE_PLOT,
        sum: plot.price,
        description: plot.name,
      });
      transactions.push(transfer);
      const rent = await rentFactory.make({ id, plot, user, card });
      rents.push(rent);
    }
    const shopFactory = factoryManager.get(Shop);
    const shops: Shop[] = [];
    for (let i = 0; i < 20; i++) {
      const id = i + 1;
      const card = faker.helpers.arrayElement(cards);
      const user = randomUserOf(card);
      const shop = await shopFactory.make({ id, user, card });
      shops.push(shop);
    }
    const productFactory = factoryManager.get(Product);
    const products: Product[] = [];
    for (let i = 0; i < 40; i++) {
      const id = i + 1;
      const shop = faker.helpers.arrayElement(shops);
      const user = randomUserOf(shop.card);
      const product = await productFactory.make({ id, shop, user });
      products.push(product);
    }
    const lockerFactory = factoryManager.get(Locker);
    const lockers: Locker[] = [];
    for (let i = 0; i < 20; i++) {
      const id = i + 1;
      const user = faker.helpers.arrayElement(users);
      const locker = await lockerFactory.make({ id, user });
      lockers.push(locker);
    }
    const orderFactory = factoryManager.get(Order);
    const orders: Order[] = [];
    for (let i = 0; i < 40; i++) {
      const id = i + 1;
      const locker = faker.helpers.arrayElement(lockers);
      const sum = faker.number.int({ min: 1, max: 10 });
      const customerCard = faker.helpers.arrayElement(
        cards.filter((card) => card.balance >= sum),
      );
      const courierCard = faker.helpers.arrayElement(cards);
      const customerUser = randomUserOf(customerCard);
      const courierUser = randomUserOf(courierCard);
      const order = await orderFactory.make({
        id,
        locker,
        customerUser,
        customerCard,
        sum,
      });
      customerCard.balance -= sum;
      const transaction = await transactionFactory.make({
        senderUser: customerUser,
        senderCard: customerCard,
        type: TransactionType.CREATE_ORDER,
        sum,
        description: order.description,
        item: order.item,
      });
      transactions.push(transaction);
      if (order.status !== Status.CREATED) {
        order.courierUser = courierUser;
        order.courierCard = courierCard;
      }
      if (order.status === Status.COMPLETED) {
        const transaction = await transactionFactory.make({
          receiverUser: customerUser,
          receiverCard: customerCard,
          type: TransactionType.COMPLETE_ORDER,
          sum,
          description: order.description,
          item: order.item,
        });
        transactions.push(transaction);
        courierCard.balance += sum;
        const transfer = await transactionFactory.make({
          senderUser: customerUser,
          senderCard: customerCard,
          receiverUser: courierUser,
          receiverCard: courierCard,
          type: TransactionType.EXECUTE_ORDER,
          sum,
          description: order.description,
          item: order.item,
        });
        transactions.push(transfer);
      }
      orders.push(order);
    }
    await dataSource.getRepository(User).save(users);
    await dataSource.getRepository(Town).save(towns);
    await dataSource.getRepository(Resident).save(residents);
    await dataSource.getRepository(Invitation).save(invitations);
    await dataSource.getRepository(Application).save(applications);
    await dataSource.getRepository(TownChunk).save(townsChunks);
    await dataSource.getRepository(Card).save(cards);
    await dataSource.getRepository(CardUser).save(cardsUsers);
    await dataSource.getRepository(Transaction).save(transactions);
    await dataSource.getRepository(Plot).save(plots);
    await dataSource.getRepository(Rent).save(rents);
    await dataSource.getRepository(Shop).save(shops);
    await dataSource.getRepository(Product).save(products);
    await dataSource.getRepository(Locker).save(lockers);
    await dataSource.getRepository(Order).save(orders);
  }
}
