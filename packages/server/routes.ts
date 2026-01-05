import express from 'express';
import type { Request, Response } from 'express';
import { chatController } from './controllers/chat.controller';
import { reviewController } from './controllers/review.controller';

// Initialize the router
const router = express.Router();

router.get('/', (req: Request, res: Response) => {
  res.send('Hello, World!');
});

router.get('/api/hello', (req: Request, res: Response) => {
  res.json({ message: 'Hello from the API!' });
});

router.post('/api/chat', chatController.sendMessage);

router.get('/api/product/:id/reviews', reviewController.getReviews);

router.post(
  '/api/product/:id/reviews/summarize',
  reviewController.summarizeReviews
);

// Export the router
export default router;
