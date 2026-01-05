import fs from 'fs';
import path from 'path';
import { conversationRepository } from '../repositories/conversation.repository';
// We can't import markdown file
import template from '../prompts/chatbox.txt';
import { llmCient } from '../llm/client';

type chatSchema = {
  id: string;
  message: string;
};

// Implementation detail

const context = fs.readFileSync(
  path.join(__dirname, '..', 'prompts', 'context.md'),
  'utf-8'
);
const instructions = template.replace('{{context}}', context);

// Public service to handle chat interactions
// Leaky abstraction over OpenAI client
export const chatService = {
  sendMessage: async (
    prompt: string,
    conversationId: string
  ): Promise<chatSchema> => {
    const response = await llmCient.generateText({
      model: 'gpt-4o-mini',
      instructions,
      prompt,
      temperature: 0.2,
      maxToken: 200,
      // Include previous response ID for context
      previousResponseId:
        conversationRepository.getLastReponseId(conversationId),
    });

    // Store the new response ID for future context
    conversationRepository.setLastReponseId(conversationId, response.id);

    // Return a custom response object in case other ai providers are used in the future, so the only change needed is here
    return {
      id: response.id,
      message: response.text,
    };
  },
};
