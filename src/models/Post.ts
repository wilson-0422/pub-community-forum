export interface Post {
  id: number;
  title: string;
  content: string;
  category_id: number;
  author_id: number;
  view_count: number;
  like_count: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface PostCreate {
  title: string;
  content: string;
  category_id: number;
  author_id: number;
}

export interface PostUpdate {
  title?: string;
  content?: string;
  category_id?: number;
  status?: string;
}
