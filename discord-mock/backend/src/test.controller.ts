import { Controller, Get } from '@nestjs/common';
import { UserService } from './modules/user/user.service';

@Controller('test')
export class TestController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async test() {
    const users = await this.userService.findAll();
    console.log('Found users:', users);
    return {
      message: 'Test successful',
      users: users,
      userCount: users.length
    };
  }

  @Get('/database')
  async testDatabase() {
    try {
      const users = await this.userService.findAll();
      return {
        success: true,
        message: 'Database connection successful',
        userCount: users.length,
        users: users
      };
    } catch (error) {
      console.error('Database connection error:', error);
      return {
        success: false,
        message: 'Database connection error',
        error: error.message
      };
    }
  }
}