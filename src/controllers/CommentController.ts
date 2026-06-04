import { Request, Response } from 'express';
import { CommentService } from '../services';

export class CommentController {
  static async store(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const postId = parseInt(req.params.postId);
      const { content, parent_id } = req.body;

      await CommentService.create({
        post_id: postId,
        author_id: user.id,
        content,
        parent_id: parent_id ? parseInt(parent_id) : undefined,
      });

      res.redirect(`/posts/${postId}`);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const deleted = await CommentService.delete(id);

      if (!deleted) {
        return res.status(404).json({ error: '评论不存在' });
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
