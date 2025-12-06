import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from '../../entities/channel.entity';
import { CreateChannelDto } from '../../dto/create-channel.dto';

@Injectable()
export class ChannelService {
  constructor(
    @InjectRepository(Channel)
    private channelRepository: Repository<Channel>,
  ) {}

  async create(createChannelDto: CreateChannelDto): Promise<Channel> {
    const channel = this.channelRepository.create(createChannelDto);
    return this.channelRepository.save(channel);
  }

  async findAll(): Promise<Channel[]> {
    return this.channelRepository.find({ relations: ['server', 'messages'] });
  }

  async findOne(id: string): Promise<Channel> {
    return this.channelRepository.findOne({
      where: { id },
      relations: ['server', 'messages']
    });
  }

  async findByServer(serverId: string): Promise<Channel[]> {
    return this.channelRepository.find({
      where: { serverId },
      relations: ['messages']
    });
  }

  async update(id: string, updateChannelDto: Partial<CreateChannelDto>): Promise<Channel> {
    await this.channelRepository.update(id, updateChannelDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.channelRepository.delete(id);
  }
}