import { db } from '../config/database';
import { User, UserCreate, UserUpdate } from '../models';
import bcrypt from 'bcrypt';

export class UserDAO {
  static async create(user: UserCreate): Promise<User> {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO users (username, email, password, avatar, bio) VALUES (?, ?, ?, ?, ?)',
        [user.username, user.email, hashedPassword, user.avatar, user.bio],
        function (err) {
          if (err) reject(err);
          else {
            db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (err, row) => {
              if (err) reject(err);
              else resolve(row as User);
            });
          }
        }
      );
    });
  }

  static async findById(id: number): Promise<User | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row as User || null);
      });
    });
  }

  static async findByEmail(email: string): Promise<User | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row as User || null);
      });
    });
  }

  static async findByUsername(username: string): Promise<User | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
        if (err) reject(err);
        else resolve(row as User || null);
      });
    });
  }

  static async findAll(): Promise<User[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM users ORDER BY created_at DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows as User[]);
      });
    });
  }

  static async update(id: number, user: UserUpdate): Promise<User | null> {
    const fields: string[] = [];
    const values: any[] = [];

    if (user.username) {
      fields.push('username = ?');
      values.push(user.username);
    }
    if (user.email) {
      fields.push('email = ?');
      values.push(user.email);
    }
    if (user.password) {
      fields.push('password = ?');
      values.push(await bcrypt.hash(user.password, 10));
    }
    if (user.avatar) {
      fields.push('avatar = ?');
      values.push(user.avatar);
    }
    if (user.bio) {
      fields.push('bio = ?');
      values.push(user.bio);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
        values,
        function (err) {
          if (err) reject(err);
          else if (this.changes === 0) resolve(null);
          else {
            db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
              if (err) reject(err);
              else resolve(row as User || null);
            });
          }
        }
      );
    });
  }

  static async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }
}
