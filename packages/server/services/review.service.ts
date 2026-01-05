import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';

export const reviewService = {
  // Directly return the promise
  getReviews: (productId: number, limit?: number): Promise<Review[]> => {
    return reviewRepository.getReviews(productId, limit);
  },

  summarizeReviews: async (productId: number) => {
    const reviews = await reviewRepository.getReviews(productId, 10);
    const jointedReviews = reviews.map((r) => r.content).join('\n\n');
    const summary = 'This is a placeholder summary!';
    return summary;
  },
};
