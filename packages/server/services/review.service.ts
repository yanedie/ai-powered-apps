import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';
import { llmCient } from '../llm/client';

// Implementation detail

export const reviewService = {
  // Directly return the promise
  getReviews: (productId: number, limit?: number): Promise<Review[]> => {
    return reviewRepository.getReviews(productId, limit);
  },

  summarizeReviews: async (productId: number) => {
    const reviews = await reviewRepository.getReviews(productId, 10);
    const jointedReviews = reviews.map((r) => r.content).join('\n\n');
    const prompt = `
      Summarize the following customer reviews into a short paragraph highlighting key themes, both positive and negative:

      ${jointedReviews}
    `;
    return llmCient.generateText({
      model: 'gpt-4o-mini',
      prompt,
      temperature: 0.2,
      maxToken: 500,
    });
  },
};
