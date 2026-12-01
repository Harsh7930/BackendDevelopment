const express = require('express'); const app = express(); const port = Number(process.env.PORT || 3000); const environment = process.env.NODE_ENV || 'development';
app.get('/', (req, res) => res.json({ message: 'Deployment environment example', environment }));
app.get('/health', (req, res) => res.json({ status: 'ok', environment, timestamp: new Date().toISOString() }));
app.listen(port, () => console.log(`Running ${environment} on http://localhost:${port}`));
