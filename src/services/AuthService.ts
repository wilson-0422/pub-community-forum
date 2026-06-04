import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { UserDAO } from '../dao';
import { User, UserCreate } from '../models';

export class AuthService {
  static async register(user: UserCreate): Promise<User> {
    const existingUser = await UserDAO.findByEmail(user.email);
    if (existingUser) {
      throw new Error('邮箱已被注册');
    }

    const existingUsername = await UserDAO.findByUsername(user.username);
    if (existingUsername) {
      throw new Error('用户名已被使用');
    }

    return UserDAO.create(user);
  }

  static async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const user = await UserDAO.findByEmail(email);
    if (!user) {
      throw new Error('邮箱或密码错误');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('邮箱或密码错误');
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '7d',
    });

    return { user, token };
  }

  static verifyToken(token: string): { userId: number } | null {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { userId: number };
      return decoded;
    } catch {
      return null;
    }
  }

  static async authenticate(token: string): Promise<User | null> {
    const decoded = this.verifyToken(token);
    if (!decoded) return null;
    return UserDAO.findById(decoded.userId);
  }
}
