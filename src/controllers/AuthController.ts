import { Request, Response } from 'express';
import { AuthService } from '../services';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { username, email, password } = req.body;
      const user = await AuthService.register({ username, email, password });
      res.status(201).json({
        id: user.id,
        username: user.username,
        email: user.email,
        created_at: user.created_at,
      });
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { user, token } = await AuthService.login(email, password);
      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      });
    } catch (error) {
      res.status(401).json({ error: (error as Error).message });
    }
  }

  static async me(req: Request, res: Response) {
    const user = (req as any).user;
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      bio: user.bio,
      created_at: user.created_at,
    });
  }
}
