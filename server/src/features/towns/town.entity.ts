import { Column, Entity, OneToMany } from 'typeorm';
import { PlaceWithUser } from '../places/place.entity';
import { Resident } from '../residents/resident.entity';
import { TownChunk } from './town-chunk.entity';

@Entity('towns')
export class Town extends PlaceWithUser {
  @Column({ default: 1 })
  level: number;

  @OneToMany(() => Resident, (resident) => resident.town)
  residents: Resident[];

  @OneToMany(() => TownChunk, (townChunk) => townChunk.town)
  townChunks: TownChunk[];
}
