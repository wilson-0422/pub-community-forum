import { PostDAO, CommentDAO, UserDAO } from '../dao';
import { Post, PostCreate, PostUpdate, Comment, CommentCreate } from '../models';

export class PostService {
  static async create(post: PostCreate): Promise<Post> {
    return PostDAO.create(post);
  }

  static async findById(id: number): Promise<Post | null> {
    return PostDAO.findById(id);
  }

  static async findAll(page: number = 1, limit: number = 10): Promise<Post[]> {
    return PostDAO.findAll(page, limit);
  }

  static async findByCategory(categoryId: number): Promise<Post[]> {
    return PostDAO.findByCategory(categoryId);
  }

  static async findByAuthor(authorId: number): Promise<Post[]> {
    return PostDAO.findByAuthor(authorId);
  }

  static async update(id: number, post: PostUpdate): Promise<Post | null> {
    return PostDAO.update(id, post);
  }

  static async delete(id: number): Promise<boolean> {
    return PostDAO.delete(id);
  }

  static async incrementView(id: number): Promise<void> {
    return PostDAO.incrementViewCount(id);
  }

  static async getPostWithDetails(id: number): Promise<{ post: Post; author: any; comments: Comment[] } | null> {
    const post = await PostDAO.findById(id);
    if (!post) return null;

    const author = await UserDAO.findById(post.author_id);
    const comments = await CommentDAO.findByPost(id);

    return { post, author, comments };
  }
}
