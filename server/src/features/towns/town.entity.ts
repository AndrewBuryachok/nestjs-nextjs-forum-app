import { Entity, OneToMany } from 'typeorm';
import { PlaceWithUser } from '../places/place.entity';
import { Resident } from '../residents/resident.entity';
import { TownChunk } from './town-chunk.entity';

@Entity('towns')
export class Town extends PlaceWithUser {
  @OneToMany(() => Resident, (resident) => resident.town)
  residents: Resident[];

  @OneToMany(() => TownChunk, (townChunk) => townChunk.town)
  townChunks: TownChunk[];
}
