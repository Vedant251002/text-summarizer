const { Router } = require('express');
const createSummarizeController = require('../controllers/summarizeController');

/**
 * Route factory — receives dependencies, returns configured router.
 * Follows OCP — new routes can be added without modifying existing ones.
 */
function createSummarizeRoutes(summarizeTextUseCase) {
  const router = Router();
  const controller = createSummarizeController(summarizeTextUseCase);

  router.post('/summarize', controller);

  return router;
}

module.exports = createSummarizeRoutes;
