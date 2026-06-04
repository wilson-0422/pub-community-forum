import { db } from '../config/database';
import { Post, PostCreate, PostUpdate } from '../models';

export class PostDAO {
  static async create(post: PostCreate): Promise<Post> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO posts (title, content, category_id, author_id) VALUES (?, ?, ?, ?)',
        [post.title, post.content, post.category_id, post.author_id],
        function (err) {
          if (err) reject(err);
          else {
            db.get('SELECT * FROM posts WHERE id = ?', [this.lastID], (err, row) => {
              if (err) reject(err);
              else resolve(row as Post);
            });
          }
        }
      );
    });
  }

  static async findById(id: number): Promise<Post | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM posts WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row as Post || null);
      });
    });
  }

  static async findAll(page: number = 1, limit: number = 10): Promise<Post[]> {
    const offset = (page - 1) * limit;
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM posts ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [limit, offset],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Post[]);
        }
      );
    });
  }

  static async findByCategory(categoryId: number): Promise<Post[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM posts WHERE category_id = ? ORDER BY created_at DESC',
        [categoryId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Post[]);
        }
      );
    });
  }

  static async findByAuthor(authorId: number): Promise<Post[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM posts WHERE author_id = ? ORDER BY created_at DESC',
        [authorId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Post[]);
        }
      );
    });
  }

  static async update(id: number, post: PostUpdate): Promise<Post | null> {
    const fields: string[] = [];
    const values: any[] = [];

    if (post.title) {
      fields.push('title = ?');
      values.push(post.title);
    }
    if (post.content) {
      fields.push('content = ?');
      values.push(post.content);
    }
    if (post.category_id !== undefined) {
      fields.push('category_id = ?');
      values.push(post.category_id);
    }
    if (post.status) {
      fields.push('status = ?');
      values.push(post.status);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE posts SET ${fields.join(', ')} WHERE id = ?`,
        values,
        function (err) {
          if (err) reject(err);
          else if (this.changes === 0) resolve(null);
          else {
            db.get('SELECT * FROM posts WHERE id = ?', [id], (err, row) => {
              if (err) reject(err);
              else resolve(row as Post || null);
            });
          }
        }
      );
    });
  }

  static async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM posts WHERE id = ?', [id], function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }

  static async incrementViewCount(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('UPDATE posts SET view_count = view_count + 1 WHERE id = ?', [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static async incrementLikeCount(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('UPDATE posts SET like_count = like_count + 1 WHERE id = ?', [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static async decrementLikeCount(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('UPDATE posts SET like_count = like_count - 1 WHERE id = ?', [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}
