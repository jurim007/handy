// server/routes/requests.js
import express from 'express';
import mongoose from 'mongoose';
import Provider from '../models/Provider.js';
import Request from '../models/Request.js';
import User from '../models/User.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

const DATE_TIME = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;
const WEEKDAYS = ['Die', 'Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht']; // getUTCDay() starts on Sunday

// The Swedish format gives "2027-01-03 10:00:00", which can be compared as text
const nowInAlbania = () => new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Tirane' });

const worksAt = ({ workdays, startTime, endTime }, date, time) => {
    const weekday = WEEKDAYS[new Date(date).getUTCDay()];
    const isWorkingHour =
        startTime < endTime
            ? time >= startTime && time < endTime
            : time >= startTime || time < endTime; // works past midnight

    return workdays.includes(weekday) && isWorkingHour;
};

// Phone numbers are shared only while a request is accepted
const forCustomer = (request) => {
    const data = request.toJSON();
    if (data.status !== 'accepted') delete data.provider?.user;
    return data;
};

const forProvider = (request) => {
    const data = request.toJSON();
    if (data.status !== 'accepted') delete data.customer?.phone;
    return data;
};

router.post('/', requireAuth, async (req, res) => {
    if (req.auth.role !== 'customer') {
        return res.status(403).json({ message: 'Vetëm klientët mund të dërgojnë kërkesa.' });
    }

    const { providerId, date, time } = req.body;
    const description = req.body.description?.trim();

    if (!description || !date || !time) {
        return res.status(400).json({ message: 'Plotëso të gjitha fushat.' });
    }
    if (description.length > 300) {
        return res.status(400).json({ message: 'Përshkrimi është shumë i gjatë.' });
    }

    const requestedFor = `${date} ${time}`;
    if (!DATE_TIME.test(requestedFor) || requestedFor <= nowInAlbania()) {
        return res.status(400).json({ message: 'Zgjidh një datë dhe orë në të ardhmen.' });
    }

    const provider =
        mongoose.isValidObjectId(providerId) && (await Provider.findById(providerId));
    if (!provider) {
        return res.status(404).json({ message: 'Punëtori nuk u gjet.' });
    }
    if (!provider.available) {
        return res.status(409).json({ message: 'Ky ofrues nuk merr kërkesa tani.' });
    }
    if (!worksAt(provider, date, time)) {
        return res.status(409).json({ message: 'Punëtori nuk punon në këtë ditë ose orë.' });
    }

    const customer = await User.findById(req.auth.id);
    if (!customer) {
        return res.status(401).json({ message: 'Duhet të hysh në llogari.' });
    }

    const request = await Request.create({
        customer: customer.id,
        provider: provider.id,
        description,
        address: [customer.address, customer.city].filter(Boolean).join(', '),
        date,
        time,
    });

    res.status(201).json(request);
});

router.get('/', requireAuth, async (req, res) => {
    if (req.auth.role !== 'customer') {
        return res.status(403).json({ message: 'Vetëm klientët mund të shohin kërkesat e tyre.' });
    }

    const requests = await Request.find({ customer: req.auth.id })
        .sort({ createdAt: -1 })
        .populate({
            path: 'provider',
            select: 'name category photo user',
            populate: { path: 'user', select: 'phone' },
        });

    res.json(requests.map(forCustomer));
});

router.get('/received', requireAuth, async (req, res) => {
    const provider = await Provider.findOne({ user: req.auth.id });
    if (!provider) {
        return res.status(403).json({ message: 'Vetëm ofruesit mund të shohin këto kërkesa.' });
    }

    const requests = await Request.find({ provider: provider.id })
        .sort({ createdAt: -1 })
        .populate('customer', 'name phone');

    res.json(requests.map(forProvider));
});

router.patch('/:id/answer', requireAuth, async (req, res) => {
    const { status } = req.body;
    if (status !== 'accepted' && status !== 'rejected') {
        return res.status(400).json({ message: 'Përgjigjja nuk është e vlefshme.' });
    }

    const provider = await Provider.findOne({ user: req.auth.id });
    const request =
        provider &&
        mongoose.isValidObjectId(req.params.id) &&
        (await Request.findOne({ _id: req.params.id, provider: provider.id }));
    if (!request) {
        return res.status(404).json({ message: 'Kërkesa nuk u gjet.' });
    }

    if (request.status !== 'pending') {
        return res.status(409).json({ message: 'Kjo kërkesë nuk është më në pritje.' });
    }

    request.status = status;
    await request.save();
    await request.populate('customer', 'name phone');

    res.json(forProvider(request));
});

router.patch('/:id/complete', requireAuth, async (req, res) => {
    const provider = await Provider.findOne({ user: req.auth.id });
    const request =
        provider &&
        mongoose.isValidObjectId(req.params.id) &&
        (await Request.findOne({ _id: req.params.id, provider: provider.id }));
    if (!request) {
        return res.status(404).json({ message: 'Kërkesa nuk u gjet.' });
    }

    if (request.status !== 'accepted') {
        return res.status(409).json({ message: 'Vetëm një kërkesë e pranuar mund të përfundohet.' });
    }

    const today = nowInAlbania().slice(0, 10);
    if (request.date > today) {
        return res.status(409).json({ message: 'Dita e punës nuk ka ardhur ende.' });
    }

    request.status = 'completed';
    await request.save();
    await request.populate('customer', 'name phone');

    res.json(forProvider(request));
});

router.patch('/:id/cancel', requireAuth, async (req, res) => {
    const request =
        mongoose.isValidObjectId(req.params.id) &&
        (await Request.findOne({ _id: req.params.id, customer: req.auth.id }));
    if (!request) {
        return res.status(404).json({ message: 'Kërkesa nuk u gjet.' });
    }

    if (request.status !== 'pending' && request.status !== 'accepted') {
        return res.status(409).json({ message: 'Kjo kërkesë nuk mund të anulohet më.' });
    }

    request.status = 'cancelled';
    await request.save();

    res.json({ id: request.id, status: request.status });
});

// The average is counted from the saved reviews, so it always matches them
const updateProviderRating = async (providerId) => {
    const [result] = await Request.aggregate([
        { $match: { provider: providerId, review: { $exists: true } } },
        { $group: { _id: null, average: { $avg: '$review.rating' }, count: { $sum: 1 } } },
    ]);

    await Provider.updateOne(
        { _id: providerId },
        { rating: Math.round(result.average * 10) / 10, ratingCount: result.count },
    );
};

router.post('/:id/review', requireAuth, async (req, res) => {
    const { rating } = req.body;
    const comment = typeof req.body.comment === 'string' ? req.body.comment.trim() : '';

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Zgjidh nga 1 deri në 5 yje.' });
    }
    if (comment.length > 300) {
        return res.status(400).json({ message: 'Komenti është shumë i gjatë.' });
    }

    const request =
        mongoose.isValidObjectId(req.params.id) &&
        (await Request.findOne({ _id: req.params.id, customer: req.auth.id }));
    if (!request) {
        return res.status(404).json({ message: 'Kërkesa nuk u gjet.' });
    }

    if (request.status !== 'completed') {
        return res.status(409).json({ message: 'Mund të vlerësosh vetëm punët e përfunduara.' });
    }
    if (request.review) {
        return res.status(409).json({ message: 'E ke vlerësuar tashmë këtë punë.' });
    }

    request.review = { rating, comment };
    await request.save();
    await updateProviderRating(request.provider);

    res.status(201).json({ id: request.id, review: request.review });
});

export default router;
