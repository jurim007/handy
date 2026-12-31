import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import mongoose from 'mongoose';
import path from 'node:path';
import authRoutes from './routes/auth.js';
import providerRoutes from './routes/providers.js';
import requestRoutes from './routes/requests.js';

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
    // Heroku receives the HTTPS request and passes it on, so Express must trust its headers
    app.set('trust proxy', 1);

    // The login cookie only works over HTTPS
    app.use((req, res, next) => {
        if (req.secure) return next();
        res.redirect(301, `https://${req.hostname}${req.originalUrl}`);
    });
}

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/requests', requestRoutes);

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.use('/api', (req, res) => {
    res.status(404).json({ message: 'Kjo adresë nuk ekziston.' });
});

if (isProduction) {
    const clientFolder = path.join(import.meta.dirname, '../client/dist');
    app.use(express.static(clientFolder));

    // React Router handles the page addresses, so they all get the same HTML file
    app.get('/{*path}', (req, res) => {
        res.sendFile(path.join(clientFolder, 'index.html'));
    });
}

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('MongoDB error:', err.message));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
