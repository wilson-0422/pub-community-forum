import { CategoryDAO, PostDAO } from '../dao';
import { Category, CategoryCreate } from '../models';

export class CategoryService {
  static async create(category: CategoryCreate): Promise<Category> {
    const existing = await CategoryDAO.findByName(category.name);
    if (existing) {
      throw new Error('分类名称已存在');
    }
    return CategoryDAO.create(category);
  }

  static async findById(id: number): Promise<Category | null> {
    return CategoryDAO.findById(id);
  }

  static async findAll(): Promise<Category[]> {
    return CategoryDAO.findAll();
  }

  static async update(id: number, category: Partial<CategoryCreate>): Promise<Category | null> {
    return CategoryDAO.update(id, category);
  }

  static async delete(id: number): Promise<boolean> {
    const posts = await PostDAO.findByCategory(id);
    if (posts.length > 0) {
      throw new Error('该分类下存在文章，无法删除');
    }
    return CategoryDAO.delete(id);
  }

  static async getCategoryWithPostCount(): Promise<{ category: Category; postCount: number }[]> {
    const categories = await CategoryDAO.findAll();
    const result = [];

    for (const category of categories) {
      const posts = await PostDAO.findByCategory(category.id);
      result.push({ category, postCount: posts.length });
    }

    return result;
  }
}
