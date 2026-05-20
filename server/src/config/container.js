const OpenAI = require('openai');
const GroqSummarizerService = require('../infrastructure/services/GroqSummarizerService');
const SummarizeTextUseCase = require('../application/usecases/SummarizeTextUseCase');

/**
 * Dependency injection container.
 * Single place to wire up all dependencies (Composition Root).
 * Follows DIP — all concrete implementations are resolved here.
 */
function createContainer() {
  const groqClient = new OpenAI({
    baseURL: 'https://api.groq.com/openai/v1',
    apiKey: process.env.GROQ_API_KEY,
  });

  const summarizerService = new GroqSummarizerService(groqClient);
  const summarizeTextUseCase = new SummarizeTextUseCase(summarizerService);

  return { summarizeTextUseCase };
}

module.exports = createContainer;
