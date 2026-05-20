const SummaryRequest = require('../../domain/entities/SummaryRequest');
const SummaryResult = require('../../domain/entities/SummaryResult');

/**
 * Use case: Summarize Text
 * Follows SRP — orchestrates summarization only.
 * Follows DIP — depends on ISummarizerService abstraction.
 * Follows OCP — new summarizer implementations can be added without modifying this class.
 */
class SummarizeTextUseCase {
  /**
   * @param {import('../../domain/interfaces/ISummarizerService')} summarizerService
   */
  constructor(summarizerService) {
    this.summarizerService = summarizerService;
  }

  /**
   * @param {{ text: string, length: string }} input
   * @returns {Promise<SummaryResult>}
   */
  async execute(input) {
    const request = new SummaryRequest(input);
    const summary = await this.summarizerService.summarize(request.text, request.length);

    const summaryWordCount = summary.split(/\s+/).filter(Boolean).length;

    return new SummaryResult({
      originalText: request.text,
      summary,
      originalWordCount: request.getWordCount(),
      summaryWordCount,
    });
  }
}

module.exports = SummarizeTextUseCase;
