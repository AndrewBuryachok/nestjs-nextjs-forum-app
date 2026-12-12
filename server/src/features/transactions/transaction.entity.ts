import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Card } from '../cards/card.entity';
import { Item, TransactionType } from '../../common/enums';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'banker_user_id', nullable: true })
  bankerUserId?: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'banker_user_id' })
  bankerUser?: User;

  @Column({ name: 'sender_user_id', nullable: true })
  senderUserId?: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'sender_user_id' })
  senderUser?: User;

  @Column({ name: 'sender_card_id', nullable: true })
  senderCardId?: number;

  @ManyToOne(() => Card, { nullable: true })
  @JoinColumn({ name: 'sender_card_id' })
  senderCard?: Card;

  @Column({ name: 'receiver_user_id', nullable: true })
  receiverUserId?: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'receiver_user_id' })
  receiverUser?: User;

  @Column({ name: 'receiver_card_id', nullable: true })
  receiverCardId?: number;

  @ManyToOne(() => Card, { nullable: true })
  @JoinColumn({ name: 'receiver_card_id' })
  receiverCard?: Card;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column()
  sum: number;

  @Column()
  description: string;

  @Column({ type: 'enum', enum: Item, nullable: true })
  item?: Item;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @DeleteDateColumn({ type: 'timestamptz', name: 'deleted_at', nullable: true })
  deletedAt?: Date;

  isFrom?: boolean;

  isTo?: boolean;
}
