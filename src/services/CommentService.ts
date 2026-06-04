import { CommentDAO, PostDAO, UserDAO } from '../dao';
import { Comment, CommentCreate } from '../models';

export class CommentService {
  static async create(comment: CommentCreate): Promise<Comment> {
    const post = await PostDAO.findById(comment.post_id);
    if (!post) {
      throw new Error('文章不存在');
    }

    if (comment.parent_id) {
      const parentComment = await CommentDAO.findById(comment.parent_id);
      if (!parentComment) {
        throw new Error('父评论不存在');
      }
    }

    return CommentDAO.create(comment);
  }

  static async findById(id: number): Promise<Comment | null> {
    return CommentDAO.findById(id);
  }

  static async findByPost(postId: number): Promise<Comment[]> {
    return CommentDAO.findByPost(postId);
  }

  static async findByAuthor(authorId: number): Promise<Comment[]> {
    return CommentDAO.findByAuthor(authorId);
  }

  static async update(id: number, content: string): Promise<Comment | null> {
    return CommentDAO.update(id, content);
  }

  static async delete(id: number): Promise<boolean> {
    return CommentDAO.delete(id);
  }

  static async getCommentsWithAuthors(postId: number): Promise<{ comment: Comment; author: any }[]> {
    const comments = await CommentDAO.findByPost(postId);
    const result = [];

    for (const comment of comments) {
      const author = await UserDAO.findById(comment.author_id);
      result.push({ comment, author });
    }

    return result;
  }
}
