import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';
import { llmCient } from '../llm/client';
import template from '../prompts/summarize-reviews.txt';

// Implementation detail

export const reviewService = {
  // Directly return the promise
  getReviews: (productId: number, limit?: number): Promise<Review[]> => {
    return reviewRepository.getReviews(productId, limit);
  },

  summarizeReviews: async (productId: number) => {
    const existingSummary = await reviewRepository.getReviewsSummary(productId);
    if (existingSummary && existingSummary.expiresAt > new Date()) {
      return existingSummary.content;
    }

    const reviews = await reviewRepository.getReviews(productId, 10);
    const jointedReviews = reviews.map((r) => r.content).join('\n\n');
    const prompt = template.replace('{{reviews}}', jointedReviews);
    const { text: summary } = await llmCient.generateText({
      model: 'gpt-4o-mini',
      prompt,
      temperature: 0.2,
      maxToken: 500,
    });

    await reviewRepository.storeReviewsSummary(productId, summary);

    return summary;
  },
};
