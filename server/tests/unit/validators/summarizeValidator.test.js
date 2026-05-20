const { validateSummarizeRequest } = require('../../../src/application/validators/summarizeValidator');

describe('summarizeValidator', () => {
  describe('validateSummarizeRequest', () => {
    it('should pass with valid text and default length', () => {
      const input = { text: 'A'.repeat(50) };
      const result = validateSummarizeRequest(input);

      expect(result.success).toBe(true);
      expect(result.data.text).toBe(input.text);
      expect(result.data.length).toBe('medium');
    });

    it('should pass with valid text and explicit length', () => {
      const input = { text: 'A'.repeat(100), length: 'short' };
      const result = validateSummarizeRequest(input);

      expect(result.success).toBe(true);
      expect(result.data.length).toBe('short');
    });

    it('should fail when text is missing', () => {
      const result = validateSummarizeRequest({});

      expect(result.success).toBe(false);
      expect(result.errors).toContain('Text is required');
    });

    it('should fail when text is too short', () => {
      const result = validateSummarizeRequest({ text: 'short' });

      expect(result.success).toBe(false);
      expect(result.errors).toContain('Text must be at least 50 characters long');
    });

    it('should fail when text exceeds max length', () => {
      const result = validateSummarizeRequest({ text: 'A'.repeat(50001) });

      expect(result.success).toBe(false);
      expect(result.errors).toContain('Text must not exceed 50,000 characters');
    });

    it('should fail with invalid length option', () => {
      const result = validateSummarizeRequest({ text: 'A'.repeat(100), length: 'invalid' });

      expect(result.success).toBe(false);
      expect(result.errors).toContain('Length must be short, medium, or detailed');
    });
  });
});
