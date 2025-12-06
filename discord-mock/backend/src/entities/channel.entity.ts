import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Server } from './server.entity';
import { Message } from './message.entity';

@Entity('channels')
export class Channel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 'text' })
  type: string; // text, voice

  @Column({ nullable: true })
  topic: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Server, server => server.channels, { onDelete: 'CASCADE' })
  server: Server;

  @Column()
  serverId: string;

  @OneToMany(() => Message, message => message.channel, { cascade: true })
  messages: Message[];
}