import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Channel } from './channel.entity';
import { User } from './user.entity';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  attachments: string; // JSON 字符串

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Channel, channel => channel.messages, { onDelete: 'CASCADE' })
  channel: Channel;

  @Column()
  channelId: string;

  @ManyToOne(() => User)
  author: User;

  @Column()
  authorId: string;
}