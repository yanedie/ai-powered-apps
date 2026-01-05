import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: process.env.OPENAI_API_BASE_URL,
  apiKey: process.env.OPENAI_API_KEY,
});

type GenerateTextOptions = {
  model?: string;
  instructions?: string;
  prompt: string;
  temperature?: number;
  maxToken?: number;
  previousResponseId?: string;
};

type GeneratedTextResult = {
  id: string;
  text: string;
};

export const llmCient = {
  async generateText({
    model = 'gpt-4o-mini',
    instructions,
    prompt,
    temperature = 0.2,
    maxToken = 300,
    previousResponseId,
  }: GenerateTextOptions): Promise<GeneratedTextResult> {
    const response = await client.responses.create({
      model,
      instructions,
      input: prompt,
      temperature,
      max_output_tokens: maxToken,
      previous_response_id: previousResponseId,
    });
    return {
      id: response.id,
      text: response.output_text,
    };
  },
};
