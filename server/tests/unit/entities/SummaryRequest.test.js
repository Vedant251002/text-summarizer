const SummaryRequest = require('../../../src/domain/entities/SummaryRequest');

describe('SummaryRequest', () => {
  it('should create with text and default length', () => {
    const request = new SummaryRequest({ text: 'Hello world' });

    expect(request.text).toBe('Hello world');
    expect(request.length).toBe('medium');
  });

  it('should calculate word count correctly', () => {
    const request = new SummaryRequest({ text: 'one two three four five' });

    expect(request.getWordCount()).toBe(5);
  });

  it('should handle multiple spaces in word count', () => {
    const request = new SummaryRequest({ text: '  one   two   three  ' });

    expect(request.getWordCount()).toBe(3);
  });
});
