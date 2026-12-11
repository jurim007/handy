import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Plotëso të gjitha fushat.' });
    }

    const exists = await User.findOne({ email });
    if (exists) {
        return res.status(409).json({ message: 'Ky email ekziston.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        passwordHash,
        role: role === 'provider' ? 'provider' : 'customer',
    });

    res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

export default router;
