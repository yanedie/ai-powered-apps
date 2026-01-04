import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';

export const reviewService = {
  // Directly return the promise
  getReviews: (productId: number): Promise<Review[]> => {
    return reviewRepository.getReviews(productId);
  },
};
