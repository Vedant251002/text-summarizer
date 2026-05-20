const createApp = require('../../src/app');

// Mock summarizer that returns predictable output
const mockSummarizeTextUseCase = {
  execute: jest.fn(),
};

let app;

beforeAll(() => {
  app = createApp({ summarizeTextUseCase: mockSummarizeTextUseCase });
});

beforeEach(() => {
  jest.clearAllMocks();
});

// Inline supertest-like helper using native http
const http = require('http');

function request(app) {
  const server = http.createServer(app);

  return {
    post(path) {
      let body = '';
      return {
        send(data) {
          body = JSON.stringify(data);
          return this;
        },
        async expect(statusCode) {
          return new Promise((resolve, reject) => {
            server.listen(0, () => {
              const port = server.address().port;
              const req = http.request(
                { hostname: 'localhost', port, path, method: 'POST', headers: { 'Content-Type': 'application/json' } },
                (res) => {
                  let responseBody = '';
                  res.on('data', (chunk) => (responseBody += chunk));
                  res.on('end', () => {
                    server.close();
                    const parsed = JSON.parse(responseBody);
                    if (res.statusCode !== statusCode) {
                      reject(new Error(`Expected ${statusCode}, got ${res.statusCode}`));
                    }
                    resolve({ status: res.statusCode, body: parsed });
                  });
                }
              );
              req.write(body);
              req.end();
            });
          });
        },
      };
    },
  };
}

describe('POST /api/summarize', () => {
  it('should return 400 for missing text', async () => {
    const res = await request(app).post('/api/summarize').send({}).expect(400);

    expect(res.body.success).toBe(false);
    expect(res.body.errors).toBeDefined();
  });

  it('should return 400 for text too short', async () => {
    const res = await request(app).post('/api/summarize').send({ text: 'short' }).expect(400);

    expect(res.body.success).toBe(false);
  });

  it('should return 200 with summary for valid input', async () => {
    mockSummarizeTextUseCase.execute.mockResolvedValue({
      summary: 'A concise summary',
      originalWordCount: 100,
      summaryWordCount: 5,
      reductionPercentage: 95,
    });

    const res = await request(app)
      .post('/api/summarize')
      .send({ text: 'A'.repeat(100), length: 'short' })
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.data.summary).toBe('A concise summary');
    expect(res.body.data.reductionPercentage).toBe(95);
  });
});
