import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
    {
        customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true },
        description: { type: String, required: true, trim: true, maxlength: 300 },
        address: String,
        date: { type: String, required: true },
        time: { type: String, required: true },
        status: {
            type: String,
            enum: ['pending', 'accepted', 'rejected', 'cancelled', 'completed'],
            default: 'pending',
        },
    },
    { timestamps: true, toJSON: { virtuals: true } },
);

export default mongoose.model('Request', requestSchema);
