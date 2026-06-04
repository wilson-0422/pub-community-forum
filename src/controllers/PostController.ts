import { Request, Response } from 'express';
import { PostService, CategoryService } from '../services';

export class PostController {
  static async index(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const categoryId = parseInt(req.query.category as string) || 0;

      let posts;
      if (categoryId) {
        posts = await PostService.findByCategory(categoryId);
      } else {
        posts = await PostService.findAll(page, limit);
      }

      const categories = await CategoryService.findAll();
      res.render('index', { posts, categories, currentCategory: categoryId });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  static async show(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const post = await PostService.getPostWithDetails(id);

      if (!post) {
        return res.status(404).render('404');
      }

      await PostService.incrementView(id);
      const categories = await CategoryService.findAll();
      res.render('post/detail', { ...post, categories });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const categories = await CategoryService.findAll();
      res.render('post/create', { categories });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  static async store(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const { title, content, category_id } = req.body;

      await PostService.create({
        title,
        content,
        category_id: parseInt(category_id),
        author_id: user.id,
      });

      res.redirect('/');
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  static async edit(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const post = await PostService.findById(id);
      const categories = await CategoryService.findAll();

      if (!post) {
        return res.status(404).render('404');
      }

      res.render('post/edit', { post, categories });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const { title, content, category_id } = req.body;

      await PostService.update(id, {
        title,
        content,
        category_id: parseInt(category_id),
      });

      res.redirect(`/posts/${id}`);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const deleted = await PostService.delete(id);

      if (!deleted) {
        return res.status(404).json({ error: '文章不存在' });
      }

      res.redirect('/');
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
