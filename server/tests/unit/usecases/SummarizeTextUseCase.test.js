const SummarizeTextUseCase = require('../../../src/application/usecases/SummarizeTextUseCase');

describe('SummarizeTextUseCase', () => {
  let mockSummarizerService;
  let useCase;

  beforeEach(() => {
    mockSummarizerService = {
      summarize: jest.fn(),
    };
    useCase = new SummarizeTextUseCase(mockSummarizerService);
  });

  it('should call summarizer service with correct arguments', async () => {
    mockSummarizerService.summarize.mockResolvedValue('Short summary');

    await useCase.execute({ text: 'This is a long text that needs summarizing', length: 'short' });

    expect(mockSummarizerService.summarize).toHaveBeenCalledWith(
      'This is a long text that needs summarizing',
      'short'
    );
  });

  it('should return a SummaryResult with correct word counts', async () => {
    const originalText = 'one two three four five six seven eight nine ten';
    mockSummarizerService.summarize.mockResolvedValue('one two three');

    const result = await useCase.execute({ text: originalText, length: 'medium' });

    expect(result.originalWordCount).toBe(10);
    expect(result.summaryWordCount).toBe(3);
    expect(result.reductionPercentage).toBe(70);
    expect(result.summary).toBe('one two three');
  });

  it('should propagate errors from the summarizer service', async () => {
    mockSummarizerService.summarize.mockRejectedValue(new Error('API error'));

    await expect(useCase.execute({ text: 'some text', length: 'medium' })).rejects.toThrow(
      'API error'
    );
  });
});
