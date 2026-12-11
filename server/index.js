import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import mongoose from 'mongoose';
import { PROVIDERS } from './data/providers.js';

const app = express();
app.use(cors());

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.get('/api/providers', (req, res) => {
    res.json(PROVIDERS);
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('MongoDB error:', err.message));

app.listen(3000, () => console.log('Server running on port 3000'));
