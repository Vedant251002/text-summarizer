const { z } = require('zod');

/**
 * Zod schema for validating summarize requests.
 * Single responsibility: input validation only.
 */
const summarizeSchema = z.object({
  text: z
    .string({ required_error: 'Text is required' })
    .min(50, 'Text must be at least 50 characters long')
    .max(50000, 'Text must not exceed 50,000 characters'),
  length: z
    .enum(['short', 'medium', 'detailed'], {
      errorMap: () => ({ message: 'Length must be short, medium, or detailed' }),
    })
    .default('medium'),
});

/**
 * Validates the summarize request body.
 * @param {object} data - Request body
 * @returns {{ success: boolean, data?: object, errors?: string[] }}
 */
function validateSummarizeRequest(data) {
  const result = summarizeSchema.safeParse(data);

  if (!result.success) {
    const errors = result.error.errors.map((e) => e.message);
    return { success: false, errors };
  }

  return { success: true, data: result.data };
}

module.exports = { summarizeSchema, validateSummarizeRequest };
