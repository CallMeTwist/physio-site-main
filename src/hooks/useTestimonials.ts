import { useState, useEffect } from 'react';
import api from '../services/api';
import { Testimonial } from '../types';

export const useFeaturedTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const response = await api.get<Testimonial[]>('/testimonials/featured');
        setTestimonials(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch testimonials');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return { testimonials, loading, error };
};