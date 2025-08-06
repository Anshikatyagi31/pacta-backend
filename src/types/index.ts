export interface IUser {
  _id?: string;
  username: string;
  email: string;
  password: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  location?: string;
  website?: string;
  skills?: string[];
  joinedDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IProject {
  _id?: string;
  title: string;
  description: string;
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
  authorId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IComment {
  _id?: string;
  content: string;
  authorId: string;
  projectId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAuthUser {
  id: string;
  username: string;
  email: string;
  fullName: string;
  token: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface SearchQuery extends PaginationQuery {
  q?: string;
  technologies?: string[];
  author?: string;
}
