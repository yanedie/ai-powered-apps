import OpenAI from 'openai';
import { conversationRepository } from '../repositories/conversation.repository';

type chatSchema = {
  id: string;
  message: string;
};

// Implementation detail
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_API_BASE_URL,
});

// Public service to handle chat interactions
// Leaky abstraction over OpenAI client
export const chatService = {
  sendMessage: async (
    prompt: string,
    conversationId: string
  ): Promise<chatSchema> => {
    const response = await client.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 100,
      // Include previous response ID for context
      previous_response_id:
        conversationRepository.getLastReponseId(conversationId),
    });

    // Store the new response ID for future context
    conversationRepository.setLastReponseId(conversationId, response.id);

    // Return a custom response object in case other ai providers are used in the future, so the only change needed is here
    return {
      id: response.id,
      message: response.output_text,
    };
  },
};
