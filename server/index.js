import express from 'express';
import { PROVIDERS } from './server/data/providers.js';

const app = express();

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.get('/api/providers', (req, res) => {
    res.json([PROVIDERS]);
});

app.listen(3000, () => console.log('Server running on port 3000'));
