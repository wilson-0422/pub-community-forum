export interface Comment {
  id: number;
  post_id: number;
  author_id: number;
  content: string;
  parent_id?: number;
  created_at: string;
}

export interface CommentCreate {
  post_id: number;
  author_id: number;
  content: string;
  parent_id?: number;
}
