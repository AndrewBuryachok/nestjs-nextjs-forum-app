import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Santa } from './santa.entity';
import { SantaError } from './santa-errors.enum';

@Injectable()
export class SantasService {
  constructor(
    @InjectRepository(Santa)
    private santasRepository: Repository<Santa>,
  ) {}

  async getMySanta(nick: string): Promise<{ nick: string }> {
    const santa = await this.santasRepository.findOneBy({ fromNick: nick });
    if (!santa) {
      throw new BadRequestException(SantaError.NOT_EXIST);
    }
    if (!santa.toNick) {
      throw new BadRequestException(SantaError.NOT_STARTED);
    }
    return { nick: santa.toNick };
  }

  async createSanta(nick: string): Promise<void> {
    const santa = await this.santasRepository.findOneBy({ fromNick: nick });
    if (santa) {
      throw new BadRequestException(SantaError.ALREADY_EXIST);
    }
    await this.create(nick);
  }

  private async create(nick: string): Promise<void> {
    try {
      const santa = this.santasRepository.create({ fromNick: nick });
      await this.santasRepository.save(santa);
    } catch (error) {
      throw new InternalServerErrorException(SantaError.CREATE_FAILED);
    }
  }
}
