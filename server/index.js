import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import mongoose from 'mongoose';
import Provider from './models/Provider.js';
import authRoutes from './routes/auth.js';
import requestRoutes from './routes/requests.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.get('/api/providers', async (req, res) => {
    const providers = await Provider.find();
    res.json(providers);
});

app.get('/api/providers/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Provider not found' });
    }
    const provider = await Provider.findById(req.params.id);
    if (!provider) {
        return res.status(404).json({ message: 'Provider not found' });
    }
    res.json(provider);
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('MongoDB error:', err.message));

app.listen(3000, () => console.log('Server running on port 3000'));
