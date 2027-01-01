// server/routes/providers.js
import express from 'express';
import mongoose from 'mongoose';
import { CATEGORY_IDS } from '../data/categories.js';
import Photo from '../models/Photo.js';
import Provider from '../models/Provider.js';
import Request from '../models/Request.js';
import User from '../models/User.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

const MAX_SERVICES = 10;
const MAX_EXPERIENCE = 60;
const DAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

// The browser shrinks photos to about 40 KB, so anything much bigger is refused
const readPhoto = express.raw({ type: 'image/jpeg', limit: '300kb' });

// Every JPEG file starts with these three bytes
const isJpeg = (data) =>
    Buffer.isBuffer(data) && data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));

// Returns '' for anything that is not text, so the checks below refuse it
const cleanText = (value) => (typeof value === 'string' ? value.trim() : '');

router.get('/', async (req, res) => {
    const providers = await Provider.find();
    res.json(providers);
});

// "/me" must come before "/:id", or Express would read "me" as an id
router.get('/me', requireAuth, async (req, res) => {
    const provider = await Provider.findOne({ user: req.auth.id });
    if (!provider) {
        return res.status(404).json({ message: 'Profili nuk u gjet.' });
    }
    res.json(provider);
});

router.patch('/me', requireAuth, async (req, res) => {
    const { category, workdays, startTime, endTime, available } = req.body;
    const name = cleanText(req.body.name);
    const city = cleanText(req.body.city);
    const about = cleanText(req.body.about);
    const price = Number(req.body.price);
    // Optional, so an empty field removes the saved years
    const experienceYears = ['', null, undefined].includes(req.body.experienceYears)
        ? undefined
        : Number(req.body.experienceYears);
    const services = Array.isArray(req.body.services)
        ? req.body.services.map(cleanText).filter(Boolean)
        : [];

    const complete =
        name &&
        CATEGORY_IDS.includes(category) &&
        city &&
        Number.isFinite(price) &&
        price > 0 &&
        Array.isArray(workdays) &&
        workdays.length > 0 &&
        workdays.every((day) => DAYS.includes(day)) &&
        TIME.test(startTime) &&
        TIME.test(endTime);
    if (!complete) {
        return res.status(400).json({ message: 'Plotëso të gjitha fushat.' });
    }
    if (about.length > 300) {
        return res.status(400).json({ message: 'Përshkrimi është shumë i gjatë.' });
    }
    if (
        experienceYears !== undefined &&
        (!Number.isInteger(experienceYears) ||
            experienceYears < 0 ||
            experienceYears > MAX_EXPERIENCE)
    ) {
        return res.status(400).json({ message: `Vitet e përvojës duhet të jenë nga 0 deri në ${MAX_EXPERIENCE}.` });
    }
    if (services.length > MAX_SERVICES) {
        return res.status(400).json({ message: `Mund të shtosh deri në ${MAX_SERVICES} shërbime.` });
    }

    const provider = await Provider.findOne({ user: req.auth.id });
    if (!provider) {
        return res.status(404).json({ message: 'Profili nuk u gjet.' });
    }

    provider.set({
        name,
        category,
        city,
        serviceArea: [city],
        price,
        experienceYears,
        workdays,
        startTime,
        endTime,
        about,
        services,
        available: available === true,
    });
    await provider.save();

    // The account keeps its own copy of the name, shown in the header
    await User.updateOne({ _id: req.auth.id }, { name });

    res.json(provider);
});

router.put('/me/photo', requireAuth, readPhoto, async (req, res) => {
    if (!isJpeg(req.body)) {
        return res.status(400).json({ message: 'Skedari nuk është foto.' });
    }

    const provider = await Provider.findOne({ user: req.auth.id });
    if (!provider) {
        return res.status(404).json({ message: 'Profili nuk u gjet.' });
    }

    await Photo.updateOne({ provider: provider.id }, { data: req.body }, { upsert: true });

    // Browsers keep photos for a long time, so a new photo needs a new address
    provider.photo = `/api/providers/${provider.id}/photo?v=${Date.now()}`;
    await provider.save();

    res.json(provider);
});

router.delete('/me/photo', requireAuth, async (req, res) => {
    const provider = await Provider.findOne({ user: req.auth.id });
    if (!provider) {
        return res.status(404).json({ message: 'Profili nuk u gjet.' });
    }

    provider.photo = undefined;
    await provider.save();
    await Photo.deleteOne({ provider: provider.id });

    res.json(provider);
});

router.get('/:id/photo', async (req, res) => {
    const photo =
        mongoose.isValidObjectId(req.params.id) &&
        (await Photo.findOne({ provider: req.params.id }));
    if (!photo) {
        return res.status(404).json({ message: 'Fotoja nuk u gjet.' });
    }

    res.set({
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
    });
    res.send(photo.data);
});

router.get('/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Provider not found' });
    }
    const provider = await Provider.findById(req.params.id);
    if (!provider) {
        return res.status(404).json({ message: 'Provider not found' });
    }
    res.json(provider);
});

router.get('/:id/reviews', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: 'Provider not found' });
    }

    const requests = await Request.find({ provider: req.params.id, review: { $exists: true } })
        .sort({ 'review.createdAt': -1 })
        .populate('customer', 'name');

    // This list is public, so it shows only the customer's first name
    res.json(
        requests.map(({ id, customer, review }) => ({
            id,
            name: customer?.name.split(' ')[0] ?? 'Klient',
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
        })),
    );
});

export default router;
