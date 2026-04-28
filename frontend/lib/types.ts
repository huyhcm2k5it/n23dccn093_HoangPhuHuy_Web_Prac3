export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  commentCount?: number;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  author: string;
  content: string;
  createdAt: string;
}

export interface PostFormData {
  title: string;
  content: string;
  author: string;
}

export interface CommentFormData {
  author: string;
  content: string;
}
