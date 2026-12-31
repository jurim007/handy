// server/routes/auth.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { CATEGORY_IDS } from '../data/categories.js';
import User from '../models/User.js';
import Provider from '../models/Provider.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
};
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

// Only these fields leave the server, so the password hash is never sent
const accountData = (user) => ({
    id: user.id,
    name: user.name,
    phone: user.phone,
    role: user.role,
    address: user.address,
    city: user.city,
});

router.post('/register', async (req, res) => {
    const { name, password, role, address } = req.body;
    const { category, city, price, workdays, startTime, endTime } = req.body;
    const phone = req.body.phone?.replace(/\s+/g, '');

    if (!name || !phone || !password) {
        return res.status(400).json({ message: 'Plotëso të gjitha fushat.' });
    }

    if (role !== 'provider' && (!address || !city)) {
        return res.status(400).json({ message: 'Plotëso adresën dhe qytetin.' });
    }

    if (role === 'provider') {
        const complete =
            CATEGORY_IDS.includes(category) &&
            city &&
            Number(price) > 0 &&
            workdays?.length > 0 &&
            startTime &&
            endTime;
        if (!complete) {
            return res.status(400).json({ message: 'Plotëso të dhënat e punës.' });
        }
    }

    const exists = await User.findOne({ phone });
    if (exists) {
        return res.status(409).json({ message: 'Ky numër ekziston.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        phone,
        address,
        city,
        passwordHash,
        role: role === 'provider' ? 'provider' : 'customer',
    });

    if (user.role === 'provider') {
        await Provider.create({
            user: user.id,
            name,
            category,
            city,
            serviceArea: [city],
            price,
            workdays,
            startTime,
            endTime,
        });
    }

    res.status(201).json(accountData(user));
});

router.post('/login', async (req, res) => {
    const { password } = req.body;
    const phone = req.body.phone?.replace(/\s+/g, '');

    const user = await User.findOne({ phone });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) {
        return res.status(401).json({ message: 'Numri ose fjalëkalimi i gabuar.' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });

    res.cookie('token', token, { ...COOKIE_OPTIONS, maxAge: SEVEN_DAYS });
    res.json({ user: accountData(user) });
});

router.post('/logout', (req, res) => {
    res.clearCookie('token', COOKIE_OPTIONS);
    res.json({ ok: true });
});

router.get('/me', requireAuth, async (req, res) => {
    const user = await User.findById(req.auth.id);
    if (!user) {
        return res.status(401).json({ message: 'Duhet të hysh në llogari.' });
    }

    res.json(accountData(user));
});

router.patch('/me', requireAuth, async (req, res) => {
    if (req.auth.role !== 'customer') {
        return res.status(403).json({ message: 'Vetëm klientët mund të ndryshojnë këto të dhëna.' });
    }

    const name = req.body.name?.trim();
    const address = req.body.address?.trim();
    const { city } = req.body;

    if (!name || !address || !city) {
        return res.status(400).json({ message: 'Plotëso të gjitha fushat.' });
    }

    const user = await User.findById(req.auth.id);
    if (!user) {
        return res.status(401).json({ message: 'Duhet të hysh në llogari.' });
    }

    user.set({ name, address, city });
    await user.save();

    res.json(accountData(user));
});

export default router;
