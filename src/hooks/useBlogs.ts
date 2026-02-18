import { useState, useEffect } from 'react';
import api from '../services/api';
import { Blog, PaginatedResponse } from '../types';

export const useBlogs = (page: number = 1, category?: string) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<any>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const params: any = { page };
        if (category) params.category = category;

        const response = await api.get<PaginatedResponse<Blog>>('/blogs', { params });
        setBlogs(response.data.data);
        setPagination({
          currentPage: response.data.current_page,
          lastPage: response.data.last_page,
          total: response.data.total,
        });
        setError(null);
      } catch (err) {
        setError('Failed to fetch blogs');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [page, category]);

  return { blogs, loading, error, pagination };
};

export const useBlog = (slug: string) => {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await api.get<Blog>(`/blogs/${slug}`);
        setBlog(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch blog');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchBlog();
  }, [slug]);

  return { blog, loading, error };
};

export const useFeaturedBlogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await api.get<Blog[]>('/blogs/featured');
        setBlogs(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch featured blogs');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return { blogs, loading, error };
};