import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { Server } from './entities/server.entity';
import { Channel } from './entities/channel.entity';
import { Message } from './entities/message.entity';
import * as path from 'path';

async function seedDatabase() {
  // 创建数据库连接
  const dataSource = new DataSource({
    type: 'sqlite',
    database: 'discord.db',
    entities: [User, Server, Channel, Message],
    synchronize: true,
  });

  await dataSource.initialize();
  console.log('Database connected successfully!');

  const userRepository = dataSource.getRepository(User);
  const serverRepository = dataSource.getRepository(Server);
  const channelRepository = dataSource.getRepository(Channel);
  const messageRepository = dataSource.getRepository(Message);

  // 检查是否已经有数据
  const existingUsers = await userRepository.find({ take: 1 });
  const forceMode = process.argv.includes('--force');

  if (existingUsers.length > 0 && !forceMode) {
    console.log('Found existing user data. Checking for missing channels and messages...');
    // 验证数据是否真的被填充
    const usersCount = await userRepository.count();
    const serversCount = await serverRepository.count();
    const channelsCount = await channelRepository.count();
    const messagesCount = await messageRepository.count();

    console.log(`Current data: ${usersCount} users, ${serversCount} servers, ${channelsCount} channels, ${messagesCount} messages`);

    // 如果没有频道数据，则继续创建频道和消息
    if (channelsCount === 0) {
      console.log('No channels found. Proceeding to create channels and messages...');
    } else {
      console.log('Channels already exist. Skipping seeding...');
      await dataSource.destroy();
      process.exit(0);
    }
  } else if (forceMode) {
    console.log('Force mode enabled. Clearing existing data...');
    // 清除现有数据（按正确顺序以避免外键约束错误）
    await dataSource.query('PRAGMA foreign_keys = OFF');

    try {
      await dataSource.query('DELETE FROM message');
    } catch (e) {
      console.log('Table message does not exist yet.');
    }
    try {
      await dataSource.query('DELETE FROM channel');
    } catch (e) {
      console.log('Table channel does not exist yet.');
    }
    try {
      await dataSource.query('DELETE FROM server_members_user');
    } catch (e) {
      console.log('Table server_members_user does not exist yet.');
    }
    try {
      await dataSource.query('DELETE FROM server');
    } catch (e) {
      console.log('Table server does not exist yet.');
    }
    try {
      await dataSource.query('DELETE FROM users');
    } catch (e) {
      console.log('Table users does not exist yet.');
    }

    await dataSource.query('PRAGMA foreign_keys = ON');
    console.log('Existing data cleared. Proceeding to seed new data...');
  }

  // 如果没有现有用户数据，则创建新用户和服务器
  let users: User[] = [];
  let servers: Server[] = [];

  // 无论是否有现有数据，都创建新用户和服务器（因为 force 模式已经清除了数据）
  console.log('Creating new users and servers...');

  // 创建示例用户
  const userNames = ['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank', 'Grace', 'Henry'];

  for (const userName of userNames) {
    // 先尝试删除现有用户（如果存在）
    try {
      await userRepository.delete({ username: userName });
    } catch (e) {
      console.log(`User ${userName} does not exist yet.`);
    }

    const user = userRepository.create({
      username: userName,
      avatar: `https://picsum.photos/200/300?random=${userName}`,
      discriminator: Math.floor(Math.random() * 9999).toString().padStart(4, '0'),
    });
    users.push(await userRepository.save(user));
  }

  // 创建示例服务器
  const serverNames = ['General Server', 'Gaming Hub', 'Development Team', 'Music Lovers', 'Book Club'];

  for (let i = 0; i < serverNames.length; i++) {
    // 先尝试删除现有服务器（如果存在）
    try {
      await serverRepository.delete({ name: serverNames[i] });
    } catch (e) {
      console.log(`Server ${serverNames[i]} does not exist yet.`);
    }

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

  console.log(`Creating channels and messages for ${servers.length} servers...`);

  for (let serverIndex = 0; serverIndex < servers.length; serverIndex++) {
    const server = servers[serverIndex];
    console.log(`Processing server ${serverIndex + 1}: ${server.name}`);

    // 为每个服务器创建频道
    const channels: Channel[] = [];

    for (let i = 0; i < 2; i++) { // 创建 2 个频道
      const channelName = channelNames[i];
      console.log(`Creating channel: ${channelName}`);

      const channel = channelRepository.create({
        name: channelName,
        type: 'text', // 只创建文本频道
        topic: `This is the ${channelName} channel for ${server.name}`,
        serverId: server.id,
      });

      try {
        const savedChannel = await channelRepository.save(channel);
        channels.push(savedChannel);
        console.log(`Channel created successfully: ${savedChannel.name}`);
      } catch (error) {
        console.error(`Error creating channel ${channelName}:`, error);
      }
    }

    // 为每个文本频道创建消息
    for (const channel of channels) {
      if (channel.type !== 'text') continue;

      console.log(`Creating messages for channel: ${channel.name}`);
      const messageCount = 3; // 创建 3 条消息

      for (let i = 0; i < messageCount; i++) {
        const randomUserIndex = Math.floor(Math.random() * server.members.length);
        const randomUser = server.members[randomUserIndex];
        const randomContent = messageContents[Math.floor(Math.random() * messageContents.length)];

        const message = messageRepository.create({
          content: randomContent,
          channelId: channel.id,
          authorId: randomUser.id,
        });

        try {
          const savedMessage = await messageRepository.save(message);
          console.log(`Message created successfully by ${randomUser.username}`);
        } catch (error) {
          console.error(`Error creating message:`, error);
        }
      }
    }

    // 更新服务器的频道列表
    server.channels = channels;
    try {
      await serverRepository.save(server);
      console.log(`Server ${server.name} updated with channels`);
    } catch (error) {
      console.error(`Error updating server ${server.name}:`, error);
    }
  }

  console.log('Database seeded successfully!');

  // 验证数据是否真的被填充
  const usersCount = await userRepository.count();
  const serversCount = await serverRepository.count();
  const channelsCount = await channelRepository.count();
  const messagesCount = await messageRepository.count();

  console.log(`Data verification: ${usersCount} users, ${serversCount} servers, ${channelsCount} channels, ${messagesCount} messages`);

  await dataSource.destroy();
}

// 运行脚本
seedDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  });
