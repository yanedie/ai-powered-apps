import axios from 'axios';

export type Review = {
  id: string;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
};

export type ReviewResponse = {
  reviews: Review[];
  summary: string;
};

export type SummarizeResponse = {
  summary: string;
};

const reviewApi = {
  async summarizeReviews(productId: number) {
    const { data } = await axios.post<SummarizeResponse>(
      `/api/product/${productId}/reviews/summarize`
    );
    return data;
  },

  async fetchReviews(productId: number) {
    const { data } = await axios.get<ReviewResponse>(
      `/api/product/${productId}/reviews`
    );
    return data;
  },
};

export default reviewApi;
