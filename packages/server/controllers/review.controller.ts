import type { Request, Response } from 'express';
import { reviewService } from '../services/review.service';
import { productRepository } from '../repositories/product.repository';
import { reviewRepository } from '../repositories/review.repository';

export const reviewController = {
  getReviews: async (req: Request, res: Response) => {
    try {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
        res.status(400).json({ error: 'Invalid product ID.' });
        return;
      }

      const reviews = await reviewService.getReviews(productId);

      res.json(reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  },

  summarizeReviews: async (req: Request, res: Response) => {
    const productId = Number(req.params.id);
    const product = await productRepository.getProduct(productId);
    const reviews = await reviewRepository.getReviews(productId);

    if (isNaN(productId)) {
      res.status(400).json({ error: 'Invalid product ID.' });
      return;
    }

    if (!product) {
      res.status(400).json({ error: 'Invalid product.' });
      return;
    }

    if (!reviews.length) {
      res.status(400).json({ error: 'No reviews to summarize.' });
      return;
    }

    const summary = await reviewService.summarizeReviews(productId);

    res.json({ summary });
  },
};
