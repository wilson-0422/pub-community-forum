import dotenv from 'dotenv';
import { db } from '../config/database';
import bcrypt from 'bcrypt';

dotenv.config();

const seedData = async () => {
  db.serialize(async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    db.run(`
      INSERT OR IGNORE INTO users (username, email, password, bio) VALUES 
      ('admin', 'admin@example.com', ?, '系统管理员'),
      ('user1', 'user1@example.com', ?, '普通用户'),
      ('developer', 'dev@example.com', ?, '开发者')
    `, [hashedPassword, hashedPassword, hashedPassword]);

    db.run(`
      INSERT OR IGNORE INTO categories (name, description, color) VALUES 
      ('技术讨论', '技术分享与讨论', '#1890ff'),
      ('生活随笔', '记录生活点滴', '#52c41a'),
      ('资源分享', '分享优质资源', '#fa8c16'),
      ('问题求助', '遇到问题求解答', '#f5222d'),
      ('活动公告', '社区活动通知', '#722ed1')
    `);

    db.run(`
      INSERT OR IGNORE INTO posts (title, content, category_id, author_id) VALUES 
      ('欢迎来到社区论坛', '欢迎大家来到我们的社区论坛！这里是一个开放的交流平台，欢迎分享技术心得、生活感悟。', 1, 1),
      ('TypeScript入门指南', 'TypeScript是JavaScript的超集，提供了静态类型检查等功能。本文将带你快速入门TypeScript。', 1, 3),
      ('周末踏青好去处', '春天来了，推荐几个适合踏青的好地方，让我们一起感受大自然的美好。', 2, 2),
      ('如何学习编程', '学习编程需要耐心和坚持，本文分享一些学习编程的心得和建议。', 1, 1),
      ('社区活动预告', '本周六将举办线上技术分享会，欢迎大家报名参加！', 5, 1)
    `);

    db.run(`
      INSERT OR IGNORE INTO comments (post_id, author_id, content) VALUES 
      (1, 2, '太棒了！终于有自己的社区了'),
      (1, 3, '希望这里能成为一个活跃的交流社区'),
      (2, 2, '写得很好，对初学者很有帮助'),
      (3, 1, '收藏了，周末去看看')
    `);

    console.log('数据初始化完成');
    db.close();
  });
};

seedData();
