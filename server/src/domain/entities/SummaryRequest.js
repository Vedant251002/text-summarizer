/**
 * Domain entity representing a summarization request.
 * Pure domain object with no external dependencies (SRP).
 */
class SummaryRequest {
  constructor({ text, length = 'medium' }) {
    this.text = text;
    this.length = length;
  }

  getWordCount() {
    return this.text.split(/\s+/).filter(Boolean).length;
  }
}

module.exports = SummaryRequest;
