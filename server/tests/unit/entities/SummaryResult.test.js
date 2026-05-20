const SummaryResult = require('../../../src/domain/entities/SummaryResult');

describe('SummaryResult', () => {
  it('should calculate reduction percentage correctly', () => {
    const result = new SummaryResult({
      originalText: 'original',
      summary: 'short',
      originalWordCount: 100,
      summaryWordCount: 25,
    });

    expect(result.reductionPercentage).toBe(75);
  });

  it('should store all properties', () => {
    const result = new SummaryResult({
      originalText: 'long text',
      summary: 'short',
      originalWordCount: 50,
      summaryWordCount: 10,
    });

    expect(result.originalText).toBe('long text');
    expect(result.summary).toBe('short');
    expect(result.originalWordCount).toBe(50);
    expect(result.summaryWordCount).toBe(10);
  });
});
