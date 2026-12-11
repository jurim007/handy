import express from 'express';
import cors from 'cors';
import { PROVIDERS } from './data/providers.js';

const app = express();
app.use(cors());

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.get('/api/providers', (req, res) => {
    res.json([PROVIDERS]);
});

app.listen(3000, () => console.log('Server running on port 3000'));
