import mongoose from 'mongoose';

const providerSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name: { type: String, required: true },
        category: { type: String, required: true },
        photo: String,
        city: String,
        price: Number,
        rating: Number,
        ratingCount: Number,
        experienceYears: Number,
        available: { type: Boolean, default: true },
        about: String,
        services: [String],
        serviceArea: [String],
        workdays: [String],
        startTime: String,
        endTime: String,
    },
    { toJSON: { virtuals: true } },
);

export default mongoose.model('Provider', providerSchema);
