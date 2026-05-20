/**
 * Interface (contract) for summarizer services.
 * Follows ISP — clients depend only on what they need.
 * Follows DIP — high-level modules depend on abstractions.
 */
class ISummarizerService {
  /**
   * @param {string} text - The text to summarize
   * @param {string} length - Desired summary length (short|medium|detailed)
   * @returns {Promise<string>} The summarized text
   */
  async summarize(text, length) {
    throw new Error('Method not implemented');
  }
}

module.exports = ISummarizerService;
