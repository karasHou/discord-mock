import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from '../../entities/message.entity';
import { CreateMessageDto } from '../../dto/create-message.dto';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}

  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const message = this.messageRepository.create(createMessageDto);
    return this.messageRepository.save(message);
  }

  async findAll(): Promise<Message[]> {
    return this.messageRepository.find({ relations: ['author', 'channel'] });
  }

  async findOne(id: string): Promise<Message> {
    return this.messageRepository.findOne({
      where: { id },
      relations: ['author', 'channel']
    });
  }

  async findByChannel(channelId: string): Promise<Message[]> {
    return this.messageRepository.find({
      where: { channelId },
      relations: ['author'],
      order: { createdAt: 'ASC' }
    });
  }

  async update(id: string, updateMessageDto: Partial<CreateMessageDto>): Promise<Message> {
    await this.messageRepository.update(id, updateMessageDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.messageRepository.delete(id);
  }
}