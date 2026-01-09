import axios, { AxiosError, CanceledError } from 'axios';
import { useEffect, useState } from 'react';

type Review = {
  id: string;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
};

type ReviewResponse = {
  reviews: Review[];
  summary: string;
};

export function useReview(productId: number) {
  const [data, setData] = useState<ReviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const { data } = await axios.get<ReviewResponse>(
          `/api/product/${productId}/reviews`,
          { signal }
        );
        setData(data);
      } catch (error) {
        setData(null);
        if (error instanceof CanceledError) return;
        if (error instanceof AxiosError) setError(new Error(error.message));
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();

    return () => {
      controller.abort();
    };
  }, [productId]);

  return { data, isLoading, error };
}

export default useReview;
