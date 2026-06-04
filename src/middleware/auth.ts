import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services';

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: '未授权' });
  }

  const user = await AuthService.authenticate(token);
  
  if (!user) {
    return res.status(401).json({ error: '无效的令牌' });
  }

  (req as any).user = user;
  next();
};

export const authenticateOptional = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (token) {
    const user = await AuthService.authenticate(token);
    if (user) {
      (req as any).user = user;
    }
  }
  
  next();
};
