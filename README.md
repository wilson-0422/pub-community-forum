
# 社区论坛系统

一个功能完整的社区论坛系统，支持用户注册、登录、发布文章、评论互动等功能。

## 适用场景

- 小型社区或团队内部交流平台
- 技术博客或知识分享社区
- 兴趣小组讨论平台

## 核心功能

1. **用户管理**
   - 用户注册、登录
   - 用户资料管理
   - JWT 认证机制

2. **文章管理**
   - 文章发布、编辑、删除
   - 文章分类管理
   - 阅读量统计

3. **评论系统**
   - 文章评论
   - 评论回复
   - 评论管理

4. **分类导航**
   - 文章分类创建
   - 分类筛选浏览

## 技术栈

- **语言**: TypeScript
- **框架**: Express.js
- **数据库**: SQLite
- **模板引擎**: EJS
- **认证**: JWT + bcrypt
- **安全**: Helmet, CORS

## 目录结构

```
repo/
├── src/
│   ├── config/          # 配置文件
│   ├── controllers/     # 控制器
│   ├── dao/             # 数据访问层
│   ├── middleware/      # 中间件
│   ├── models/          # 数据模型
│   ├── routes/          # 路由配置
│   ├── services/        # 业务服务层
│   └── server.ts        # 服务入口
├── views/               # 页面模板
├── public/              # 静态资源
├── data/                # 数据库文件
├── package.json
├── tsconfig.json
└── .env
```

## Docker 启动方式

```bash
# 构建镜像
docker build -t pub-community-forum .

# 运行容器
docker run -p 8080:8080 pub-community-forum
```

## 本地启动方式

```bash
# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 初始化数据
npm run seed

# 启动服务
npm start
```

## 默认账号

- 用户名: admin
- 邮箱: admin@example.com
- 密码: admin123

## 可扩展方向

1. 支持 Markdown 编辑器
2. 添加图片上传功能
3. 实现用户关注系统
4. 添加文章点赞功能
5. 支持全文搜索
6. 添加管理员后台
7. 实现邮件通知功能
