const ISummarizerService = require('../../domain/interfaces/ISummarizerService');

const LENGTH_PROMPTS = {
  short: 'Summarize in 1-2 sentences, only the most critical point.',
  medium: 'Summarize in 3-5 sentences, covering key points concisely.',
  detailed: 'Summarize in a short paragraph, preserving important details and nuance.',
};

/**
 * OpenRouter implementation of ISummarizerService.
 * Uses OpenRouter API (OpenAI-compatible) to access various models.
 * Follows LSP — can replace any ISummarizerService without breaking behavior.
 * Follows SRP — only handles OpenRouter communication.
 */
class OpenRouterSummarizerService extends ISummarizerService {
  /**
   * @param {import('openai').default} client - OpenAI-compatible client pointed at OpenRouter
   */
  constructor(client) {
    super();
    this.client = client;
  }

  async summarize(text, length = 'medium') {
    const systemPrompt = `You are a precise text summarizer. ${LENGTH_PROMPTS[length]} Do not add opinions or information not present in the original text.`;

    const response = await this.client.chat.completions.create({
      model: 'meta-llama/llama-3.1-8b-instruct:free',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Summarize the following text:\n\n${text}` },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    return response.choices[0].message.content.trim();
  }
}

module.exports = OpenRouterSummarizerService;
