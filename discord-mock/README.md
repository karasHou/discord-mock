# Discord Mock

基于 Vue3 + Vite + TypeScript + NestJS + SQLite 技术栈实现的一个简化版 Discord Web 应用。

## 功能特性

- ✅ 用户登录系统
- ✅ 服务器列表展示
- ✅ 频道列表展示（文本频道和语音频道）
- ✅ 实时聊天功能
- ✅ 消息历史记录
- ✅ 用户在线状态显示
- ✅ 响应式布局设计

## 技术栈

### 前端
- Vue 3 + Composition API
- Vite 5
- TypeScript
- Axios (HTTP 客户端)
- CSS3 (Flexbox, Grid, 动画效果)

### 后端
- NestJS 11
- TypeScript
- SQLite 3 (数据库)
- TypeORM (ORM 框架)
- Express (HTTP 服务器)

## 项目结构

```
discord-mock/
├── frontend/                 # 前端项目目录
│   ├── src/
│   │   ├── components/      # Vue 组件
│   │   │   ├── layout/     # 布局组件（ServerList, ChannelList, ChatWindow 等）
│   │   │   └── common/     # 通用组件（LoginForm 等）
│   │   ├── services/        # API 服务层
│   │   ├── types/           # TypeScript 类型定义
│   │   ├── store/           # 状态管理
│   │   ├── App.vue          # 根组件
│   │   └── main.ts          # 入口文件
│   ├── public/
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── backend/                  # 后端项目目录
│   ├── src/
│   │   ├── modules/         # 业务模块
│   │   │   ├── server/     # 服务器模块
│   │   │   ├── channel/    # 频道模块
│   │   │   ├── user/       # 用户模块
│   │   │   └── message/    # 消息模块
│   │   ├── entities/        # 数据库实体
│   │   ├── dto/             # 数据传输对象
│   │   ├── app.module.ts    # 根模块
│   │   └── main.ts          # 入口文件
│   ├── tsconfig.json
│   ├── nest-cli.json
│   └── package.json
└── README.md
```

## 安装和运行

### 前置要求

- Node.js 18+
- npm 或 yarn

### 启动后端服务

```bash
cd backend
npm install
npm run start:dev
```

后端服务将在 http://localhost:3000 启动。

### 启动前端服务

打开新的终端窗口：

```bash
cd frontend
npm install
npm run dev
```

前端服务将在 http://localhost:5173 启动。

### 访问应用

在浏览器中打开 http://localhost:5173 即可访问应用。

## API 接口

### 用户接口
- `GET /users` - 获取所有用户
- `GET /users/:id` - 获取指定用户
- `POST /users` - 创建新用户
- `PATCH /users/:id` - 更新用户信息
- `DELETE /users/:id` - 删除用户

### 服务器接口
- `GET /servers` - 获取所有服务器
- `GET /servers/:id` - 获取指定服务器
- `POST /servers` - 创建新服务器
- `PATCH /servers/:id` - 更新服务器信息
- `DELETE /servers/:id` - 删除服务器
- `POST /servers/:id/members/:userId` - 添加成员到服务器

### 频道接口
- `GET /channels` - 获取所有频道
- `GET /channels/:id` - 获取指定频道
- `GET /channels/server/:serverId` - 获取服务器下的所有频道
- `POST /channels` - 创建新频道
- `PATCH /channels/:id` - 更新频道信息
- `DELETE /channels/:id` - 删除频道

### 消息接口
- `GET /messages` - 获取所有消息
- `GET /messages/:id` - 获取指定消息
- `GET /messages/channel/:channelId` - 获取频道下的所有消息
- `POST /messages` - 创建新消息
- `PATCH /messages/:id` - 更新消息
- `DELETE /messages/:id` - 删除消息

## 数据库结构

### Users 表
- `id` (UUID, 主键)
- `username` (字符串, 唯一)
- `avatar` (字符串, 可选)
- `discriminator` (字符串, 可选)
- `createdAt` (时间戳)
- `updatedAt` (时间戳)

### Servers 表
- `id` (UUID, 主键)
- `name` (字符串)
- `icon` (字符串, 可选)
- `ownerId` (字符串, 可选)
- `createdAt` (时间戳)
- `updatedAt` (时间戳)

### Channels 表
- `id` (UUID, 主键)
- `name` (字符串)
- `type` (字符串, 默认: 'text')
- `topic` (字符串, 可选)
- `serverId` (字符串, 外键关联 Servers)
- `createdAt` (时间戳)
- `updatedAt` (时间戳)

### Messages 表
- `id` (UUID, 主键)
- `content` (文本)
- `attachments` (字符串, JSON 格式, 可选)
- `channelId` (字符串, 外键关联 Channels)
- `authorId` (字符串, 外键关联 Users)
- `createdAt` (时间戳)
- `updatedAt` (时间戳)

### 关联关系
- Users ↔ Servers (多对多)
- Servers ↔ Channels (一对多)
- Channels ↔ Messages (一对多)
- Users ↔ Messages (一对多)

## 开发说明

### 前端开发

1. 使用 Vue 3 Composition API 进行组件开发
2. 状态管理使用简单的 ref 和 computed，复杂状态可考虑使用 Pinia
3. API 调用使用 Axios，封装在 `src/services/api.ts` 中
4. 组件样式使用 Scoped CSS，确保样式隔离

### 后端开发

1. 使用 NestJS 模块化架构，每个业务模块包含 controller、service 和 module
2. 使用 TypeORM 进行数据库操作，实体定义在 `src/entities/` 中
3. 使用 DTO 进行数据验证和传输，定义在 `src/dto/` 中
4. 启用 CORS 支持，允许前端应用访问后端 API

## 扩展功能建议

- [ ] 实现 WebSocket 实时消息推送
- [ ] 添加用户头像上传功能
- [ ] 实现频道创建和管理功能
- [ ] 添加角色和权限管理
- [ ] 实现语音通话功能
- [ ] 添加消息搜索和过滤功能
- [ ] 实现消息删除和编辑功能
- [ ] 添加服务器邀请功能
- [ ] 实现移动端响应式设计

## 许可证

MIT License
