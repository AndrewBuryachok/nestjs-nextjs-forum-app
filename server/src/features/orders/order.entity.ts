import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Locker } from '../lockers/locker.entity';
import { User } from '../users/user.entity';
import { Card } from '../cards/card.entity';
import { Item, Status, Unit } from '../../common/enums';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'locker_id' })
  lockerId: number;

  @ManyToOne(() => Locker, { nullable: false })
  @JoinColumn({ name: 'locker_id' })
  locker: Locker;

  @Column({ name: 'customer_user_id' })
  customerUserId: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'customer_user_id' })
  customerUser: User;

  @Column({ name: 'customer_card_id' })
  customerCardId: number;

  @ManyToOne(() => Card, { nullable: false })
  @JoinColumn({ name: 'customer_card_id' })
  customerCard: Card;

  @Column({ name: 'courier_user_id', nullable: true })
  courierUserId?: number | null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'courier_user_id' })
  courierUser?: User | null;

  @Column({ name: 'courier_card_id', nullable: true })
  courierCardId?: number | null;

  @ManyToOne(() => Card, { nullable: true })
  @JoinColumn({ name: 'courier_card_id' })
  courierCard?: Card | null;

  @Column({ type: 'enum', enum: Item })
  item: Item;

  @Column()
  description: string;

  @Column()
  amount: number;

  @Column({ type: 'enum', enum: Unit })
  unit: Unit;

  @Column()
  sum: number;

  @Column({ type: 'enum', enum: Status })
  status: Status;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @DeleteDateColumn({ type: 'timestamptz', name: 'deleted_at', nullable: true })
  deletedAt?: Date;

  isFrom?: boolean;

  isTo?: boolean;
}
