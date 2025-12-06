import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { seedDatabase } from './seed-data';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 启用 CORS
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true,
  });

  // 暂时移除数据填充，稍后手动处理
  // const dataSource = app.get('DataSource');
  // await seedDatabase(dataSource);

  await app.listen(3000);
  console.log('Backend server is running on http://localhost:3000');
}

bootstrap();