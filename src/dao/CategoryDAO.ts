import { db } from '../config/database';
import { Category, CategoryCreate } from '../models';

export class CategoryDAO {
  static async create(category: CategoryCreate): Promise<Category> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO categories (name, description, color, icon) VALUES (?, ?, ?, ?)',
        [category.name, category.description, category.color || '#1890ff', category.icon || 'folder'],
        function (err) {
          if (err) reject(err);
          else {
            db.get('SELECT * FROM categories WHERE id = ?', [this.lastID], (err, row) => {
              if (err) reject(err);
              else resolve(row as Category);
            });
          }
        }
      );
    });
  }

  static async findById(id: number): Promise<Category | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM categories WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row as Category || null);
      });
    });
  }

  static async findAll(): Promise<Category[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM categories ORDER BY name ASC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Category[]);
      });
    });
  }

  static async findByName(name: string): Promise<Category | null> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM categories WHERE name = ?', [name], (err, row) => {
        if (err) reject(err);
        else resolve(row as Category || null);
      });
    });
  }

  static async update(id: number, category: Partial<CategoryCreate>): Promise<Category | null> {
    const fields: string[] = [];
    const values: any[] = [];

    if (category.name) {
      fields.push('name = ?');
      values.push(category.name);
    }
    if (category.description) {
      fields.push('description = ?');
      values.push(category.description);
    }
    if (category.color) {
      fields.push('color = ?');
      values.push(category.color);
    }
    if (category.icon) {
      fields.push('icon = ?');
      values.push(category.icon);
    }

    values.push(id);

    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
        values,
        function (err) {
          if (err) reject(err);
          else if (this.changes === 0) resolve(null);
          else {
            db.get('SELECT * FROM categories WHERE id = ?', [id], (err, row) => {
              if (err) reject(err);
              else resolve(row as Category || null);
            });
          }
        }
      );
    });
  }

  static async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM categories WHERE id = ?', [id], function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }
}
