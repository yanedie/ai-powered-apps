import OpenAI from 'openai';
import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';

// Implementation detail
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_API_BASE_URL,
});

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
    const response = await client.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 500,
    });
    return {
      summary: response.output_text,
    };
  },
};
