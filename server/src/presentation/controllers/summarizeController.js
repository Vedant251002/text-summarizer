const { validateSummarizeRequest } = require('../../application/validators/summarizeValidator');

/**
 * Controller factory for summarize endpoint.
 * Follows DIP — receives use case as dependency.
 * Follows SRP — only handles HTTP request/response.
 */
function createSummarizeController(summarizeTextUseCase) {
  return async (req, res, next) => {
    try {
      const validation = validateSummarizeRequest(req.body);

      if (!validation.success) {
        return res.status(400).json({
          success: false,
          errors: validation.errors,
        });
      }

      const result = await summarizeTextUseCase.execute(validation.data);

      return res.status(200).json({
        success: true,
        data: {
          summary: result.summary,
          originalWordCount: result.originalWordCount,
          summaryWordCount: result.summaryWordCount,
          reductionPercentage: result.reductionPercentage,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = createSummarizeController;
