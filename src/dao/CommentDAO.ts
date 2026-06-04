import { db } from '../config/database';
import { Comment, CommentCreate } from '../models';

export class CommentDAO {
  static async create(comment: CommentCreate): Promise<Comment> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO comments (post_id, author_id, content, parent_id) VALUES (?, ?, ?, ?)',
        [comment.post_id, comment.author_id, comment.content, comment.parent_id],
        function (err) {
          if (err) reject(err);
          else {
            db.get('SELECT * FROM comments WHERE id = ?', [this.lastID], (err, row) => {
              if (err) reject(err);
              else resolve(row as Comment);
            });
          }
        }
      );
    });
  }

  static async findById(id: number): Promise<Comment | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM comments WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row as Comment || null);
      });
    });
  }

  static async findByPost(postId: number): Promise<Comment[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC',
        [postId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Comment[]);
        }
      );
    });
  }

  static async findByAuthor(authorId: number): Promise<Comment[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM comments WHERE author_id = ? ORDER BY created_at DESC',
        [authorId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Comment[]);
        }
      );
    });
  }

  static async findByParent(parentId: number): Promise<Comment[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM comments WHERE parent_id = ? ORDER BY created_at ASC',
        [parentId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows as Comment[]);
        }
      );
    });
  }

  static async update(id: number, content: string): Promise<Comment | null> {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE comments SET content = ? WHERE id = ?',
        [content, id],
        function (err) {
          if (err) reject(err);
          else if (this.changes === 0) resolve(null);
          else {
            db.get('SELECT * FROM comments WHERE id = ?', [id], (err, row) => {
              if (err) reject(err);
              else resolve(row as Comment || null);
            });
          }
        }
      );
    });
  }

  static async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM comments WHERE id = ?', [id], function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }
}
