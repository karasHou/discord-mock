import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { Server } from './entities/server.entity';
import { Channel } from './entities/channel.entity';
import { Message } from './entities/message.entity';

export async function seedDatabase(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(User);
  const serverRepository = dataSource.getRepository(Server);
  const channelRepository = dataSource.getRepository(Channel);
  const messageRepository = dataSource.getRepository(Message);

  // 检查是否已经有数据
  const existingUsers = await userRepository.find();
  if (existingUsers.length > 0) {
    console.log('Database already seeded. Skipping...');
    return;
  }

  console.log('Seeding database...');

  // 创建示例用户
  const users: User[] = [];
  const userNames = ['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank', 'Grace', 'Henry'];

  for (const userName of userNames) {
    const user = userRepository.create({
      username: userName,
      avatar: `https://picsum.photos/200/300?random=${userName}`,
      discriminator: Math.floor(Math.random() * 9999).toString().padStart(4, '0'),
    });
    users.push(await userRepository.save(user));
  }

  // 创建示例服务器
  const servers: Server[] = [];
  const serverNames = ['General Server', 'Gaming Hub', 'Development Team', 'Music Lovers', 'Book Club'];

  for (let i = 0; i < serverNames.length; i++) {
    const server = serverRepository.create({
      name: serverNames[i],
      icon: `https://picsum.photos/200/300?random=${serverNames[i]}`,
      ownerId: users[0].id,
      members: users.slice(0, Math.floor(Math.random() * users.length) + 2), // 随机 2-8 个成员
    });
    servers.push(await serverRepository.save(server));
  }

  // 创建示例频道和消息
  const channelNames = ['general', 'random', 'announcements', 'help', 'off-topic'];
  const messageContents = [
    'Hello everyone! Welcome to the server.',
    'How are you doing today?',
    'Does anyone have any questions?',
    'I\'m excited to be here!',
    'Does anyone want to play some games later?',
    'I just finished a new project!',
    'What do you think about the new features?',
    'Has anyone seen the latest movie?',
    'I need help with something, can anyone assist?',
    'Thanks for all the help everyone!',
  ];

  for (const server of servers) {
    // 为每个服务器创建频道
    const channels: Channel[] = [];

    for (let i = 0; i < Math.floor(Math.random() * channelNames.length) + 2; i++) {
      const channel = channelRepository.create({
        name: channelNames[i],
        type: i === 0 ? 'text' : Math.random() > 0.5 ? 'text' : 'voice',
        topic: `This is the ${channelNames[i]} channel for ${server.name}`,
        serverId: server.id,
      });
      channels.push(await channelRepository.save(channel));
    }

    // 为每个文本频道创建消息
    for (const channel of channels) {
      if (channel.type !== 'text') continue;

      const messageCount = Math.floor(Math.random() * 15) + 5; // 5-20 条消息

      for (let i = 0; i < messageCount; i++) {
        const randomUser = server.members[Math.floor(Math.random() * server.members.length)];
        const randomContent = messageContents[Math.floor(Math.random() * messageContents.length)];

        const message = messageRepository.create({
          content: randomContent,
          channelId: channel.id,
          authorId: randomUser.id,
        });

        await messageRepository.save(message);
      }
    }

    // 更新服务器的频道列表
    server.channels = channels;
    await serverRepository.save(server);
  }

  console.log('Database seeded successfully!');
}
