const express = require('express');
const cors = require('cors');
const createSummarizeRoutes = require('./presentation/routes/summarizeRoutes');
const errorHandler = require('./presentation/middleware/errorHandler');

/**
 * App factory — creates Express app with injected dependencies.
 * Testable in isolation (no side effects on import).
 */
function createApp(container) {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api', createSummarizeRoutes(container.summarizeTextUseCase));

  app.use(errorHandler);

  return app;
}

module.exports = createApp;
