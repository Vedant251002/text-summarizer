/**
 * Domain entity representing a summarization result.
 */
class SummaryResult {
  constructor({ originalText, summary, originalWordCount, summaryWordCount }) {
    this.originalText = originalText;
    this.summary = summary;
    this.originalWordCount = originalWordCount;
    this.summaryWordCount = summaryWordCount;
    this.reductionPercentage = Math.round(
      ((originalWordCount - summaryWordCount) / originalWordCount) * 100
    );
  }
}

module.exports = SummaryResult;
