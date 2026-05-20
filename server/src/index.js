require('dotenv').config();
const createApp = require('./app');
const createContainer = require('./config/container');

const PORT = process.env.PORT || 3001;

const container = createContainer();
const app = createApp(container);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
