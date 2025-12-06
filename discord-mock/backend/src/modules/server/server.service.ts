import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Server } from '../../entities/server.entity';
import { CreateServerDto } from '../../dto/create-server.dto';

@Injectable()
export class ServerService {
  constructor(
    @InjectRepository(Server)
    private serverRepository: Repository<Server>,
  ) {}

  async create(createServerDto: CreateServerDto): Promise<Server> {
    const server = this.serverRepository.create(createServerDto);
    return this.serverRepository.save(server);
  }

  async findAll(): Promise<Server[]> {
    return this.serverRepository.find({ relations: ['channels', 'members'] });
  }

  async findOne(id: string): Promise<Server> {
    return this.serverRepository.findOne({
      where: { id },
      relations: ['channels', 'members']
    });
  }

  async update(id: string, updateServerDto: Partial<CreateServerDto>): Promise<Server> {
    await this.serverRepository.update(id, updateServerDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.serverRepository.delete(id);
  }

  async addMember(serverId: string, userId: string): Promise<Server> {
    const server = await this.findOne(serverId);
    // 这里简化处理，实际项目中应该检查用户是否已存在
    return this.serverRepository.save(server);
  }
}