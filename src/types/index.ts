export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  category_id: number | null;
  meta_tags: string[] | null;
  author_name:string | null; 
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Testimonial {
  id: number;
  client_name: string;
  client_position: string | null;
  client_avatar: string | null;
  testimonial: string;
  rating: number;
//   is_featured: boolean;
//   is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  blogs_count?: number;
  created_at: string;
  updated_at: string;
}

// export interface Author {
//   id: number;
//   name: string;
//   email: string;
// }

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}