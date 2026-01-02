import type { Request, Response } from 'express';
import z from 'zod';
import { chatService } from '../services/chat.service';

// Implementation detail
const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt is required.')
    .max(1000, 'Prompt is too long (max 1000 characters).'),
  conversationId: z.uuid(),
});

// Public interface
export const chatController = {
  sendMessage: async (req: Request, res: Response) => {
    const result = chatSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json(z.treeifyError(result.error));
    }

    try {
      // Extract prompt from request body
      const { prompt, conversationId } = req.body;

      // Here the response is not the one directly from OpenAI, but from our chatService
      const response = await chatService.sendMessage(prompt, conversationId);

      res.json({ message: response.message });
    } catch (error) {
      res
        .status(500)
        .json({ error: 'An error occurred while processing your request.' });
    }
  },
};
