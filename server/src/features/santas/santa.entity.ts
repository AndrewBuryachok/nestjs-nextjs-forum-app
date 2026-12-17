import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('santas')
export class Santa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'from_nick' })
  fromNick: string;

  @Column({ name: 'to_nick', nullable: true })
  toNick?: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;
}
