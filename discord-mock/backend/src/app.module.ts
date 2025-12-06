import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServerModule } from './modules/server/server.module';
import { ChannelModule } from './modules/channel/channel.module';
import { UserModule } from './modules/user/user.module';
import { MessageModule } from './modules/message/message.module';
import { TestController } from './test.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'discord.db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // 生产环境中应设置为 false
    }),
    ServerModule,
    ChannelModule,
    UserModule,
    MessageModule,
  ],
  controllers: [TestController],
  providers: [],
})
export class AppModule {}